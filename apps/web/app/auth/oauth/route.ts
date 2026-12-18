import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { checkOAuthProviderStatus, getRequestAuthOrigin, getRuntimeSupabasePublicConfig } from "@/lib/auth/oauth-providers";
import { getSafeRedirectPath } from "@/lib/auth/protected-routes";
import { isLiveDatabaseConfigured } from "@/lib/marketplace/demo-mode";
import { createRouteHandlerClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

const oauthProviderSchema = z.enum(["google", "apple"]);

function authErrorRedirect(origin: string, returnPath: "/login" | "/signup", next: string, message: string) {
  const target = new URL(returnPath, origin);
  target.searchParams.set("next", next);
  target.searchParams.set("authError", message);
  return NextResponse.redirect(target);
}

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const origin = getRequestAuthOrigin({ requestUrl: request.url, headers: request.headers });
  const next = getSafeRedirectPath(requestUrl.searchParams.get("next"), "/dashboard");
  const returnPath = requestUrl.searchParams.get("from") === "signup" ? "/signup" : "/login";
  const parsedProvider = oauthProviderSchema.safeParse(requestUrl.searchParams.get("provider"));

  if (!parsedProvider.success) {
    return authErrorRedirect(origin, returnPath, next, "Unsupported sign-on provider.");
  }

  const provider = parsedProvider.data;
  const providerName = provider === "google" ? "Google" : "Apple";
  const notConnected = `${providerName} sign-in isn't connected yet. Please use email for now.`;

  if (!isLiveDatabaseConfigured()) {
    return authErrorRedirect(origin, returnPath, next, notConnected);
  }

  const { url, anonKey } = getRuntimeSupabasePublicConfig();
  const status = await checkOAuthProviderStatus(provider, url, anonKey);
  if (status === "disabled") {
    return authErrorRedirect(origin, returnPath, next, notConnected);
  }

  const { supabase, applyCookies } = createRouteHandlerClient(request);
  const callbackUrl = new URL("/auth/callback", origin);
  callbackUrl.searchParams.set("next", next);

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo: callbackUrl.toString(),
      ...(provider === "google" ? { queryParams: { prompt: "select_account" } } : {})
    }
  });

  if (error || !data.url) {
    const message = error && /not enabled|unsupported provider/i.test(error.message)
      ? notConnected
      : error?.message ?? `Unable to start ${providerName} sign-in.`;
    return applyCookies(authErrorRedirect(origin, returnPath, next, message));
  }

  return applyCookies(NextResponse.redirect(data.url));
}
