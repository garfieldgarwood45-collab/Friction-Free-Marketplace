import { NextResponse, type NextRequest } from "next/server";
import { createRouteHandlerClient } from "@/lib/supabase/server";
import { getSafeRedirectPath } from "@/lib/auth/protected-routes";
import { getRequestAuthOrigin } from "@/lib/auth/oauth-providers";

export const dynamic = "force-dynamic";

function getSafeNext(value: string | null) {
  return getSafeRedirectPath(value, "/dashboard");
}

function formatOAuthCallbackError(errorCode: string | null, errorDescription: string | null) {
  if (errorCode === "access_denied") {
    return "Google sign-in was canceled.";
  }
  const description = errorDescription?.trim();
  if (description && description.length <= 160 && !/[<>]/.test(description)) {
    return description;
  }
  return "Unable to confirm your session. Please try signing in again.";
}

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const origin = getRequestAuthOrigin({ requestUrl: request.url, headers: request.headers });
  const next = getSafeNext(requestUrl.searchParams.get("next"));
  const oauthError = requestUrl.searchParams.get("error") ?? requestUrl.searchParams.get("error_code");
  const oauthDescription = requestUrl.searchParams.get("error_description");

  if (oauthError) {
    const loginUrl = new URL("/login", origin);
    loginUrl.searchParams.set("next", next);
    loginUrl.searchParams.set("authError", formatOAuthCallbackError(oauthError, oauthDescription));
    return NextResponse.redirect(loginUrl);
  }

  const code = requestUrl.searchParams.get("code");
  if (code) {
    const { supabase, applyCookies } = createRouteHandlerClient(request);
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      return applyCookies(NextResponse.redirect(new URL(next, origin)));
    }
    console.error("OAuth callback code exchange failed", error.message);
  }

  const failureUrl = new URL("/login", origin);
  failureUrl.searchParams.set("next", next);
  failureUrl.searchParams.set(
    "authError",
    code
      ? "Your sign-in session expired or could not be confirmed. Please try again."
      : "Unable to confirm your session. Please try signing in again."
  );
  return NextResponse.redirect(failureUrl);
}
