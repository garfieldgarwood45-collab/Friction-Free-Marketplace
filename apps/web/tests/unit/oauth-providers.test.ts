import { NextRequest, NextResponse } from "next/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  checkOAuthProviderStatus,
  getConfiguredOAuthProviders,
  getRequestAuthOrigin,
  getRuntimeSupabasePublicConfig,
  isAuthOAuthProviderEnabled
} from "@/lib/auth/oauth-providers";

const routeMocks = vi.hoisted(() => ({
  signInWithOAuth: vi.fn(),
  exchangeCodeForSession: vi.fn(),
  liveDb: true,
  cookiePairs: [] as Array<{ name: string; value: string; options?: Record<string, unknown> }>
}));

vi.mock("@/lib/marketplace/demo-mode", () => ({
  isLiveDatabaseConfigured: () => routeMocks.liveDb
}));

vi.mock("@/lib/supabase/server", () => ({
  createRouteHandlerClient: () => ({
    supabase: {
      auth: {
        signInWithOAuth: routeMocks.signInWithOAuth,
        exchangeCodeForSession: routeMocks.exchangeCodeForSession
      }
    },
    applyCookies(response: NextResponse) {
      routeMocks.cookiePairs.forEach(({ name, value, options }) => {
        response.cookies.set(name, value, options);
      });
      return response;
    }
  })
}));

import { GET as oauthStart } from "@/app/auth/oauth/route";
import { GET as oauthCallback } from "@/app/auth/callback/route";

describe("Supabase OAuth provider readiness", () => {
  const originalFetch = globalThis.fetch;

  afterEach(() => {
    globalThis.fetch = originalFetch;
    routeMocks.liveDb = true;
    routeMocks.cookiePairs = [];
    routeMocks.signInWithOAuth.mockReset();
    routeMocks.exchangeCodeForSession.mockReset();
  });

  it("allows a provider that Auth reports as enabled", async () => {
    const request = vi.fn(async () => new Response(JSON.stringify({ external: { google: true } }), { status: 200 }));

    await expect(isAuthOAuthProviderEnabled("google", "https://project.supabase.co", "anon-key", request)).resolves.toBe(true);
    await expect(checkOAuthProviderStatus("google", "https://project.supabase.co", "anon-key", request)).resolves.toBe("enabled");
    expect(request).toHaveBeenCalledWith(new URL("https://project.supabase.co/auth/v1/settings"), expect.objectContaining({
      headers: { apikey: "anon-key" },
      cache: "no-store"
    }));
  });

  it("distinguishes explicitly disabled providers from transient lookup failures", async () => {
    const disabled = vi.fn(async () => new Response(JSON.stringify({ external: { google: false } }), { status: 200 }));
    const malformed = vi.fn(async () => new Response(JSON.stringify({}), { status: 200 }));
    const unavailable = vi.fn(async () => new Response("unavailable", { status: 503 }));
    const networkError = vi.fn(async () => { throw new Error("network unavailable"); });

    await expect(checkOAuthProviderStatus("google", "https://project.supabase.co", "anon-key", disabled)).resolves.toBe("disabled");
    await expect(checkOAuthProviderStatus("google", "https://project.supabase.co", "anon-key", malformed)).resolves.toBe("unknown");
    await expect(checkOAuthProviderStatus("google", "https://project.supabase.co", "anon-key", unavailable)).resolves.toBe("unknown");
    await expect(checkOAuthProviderStatus("google", "https://project.supabase.co", "anon-key", networkError)).resolves.toBe("unknown");
  });

  it("resolves configured providers and safe request origins", () => {
    expect(getRuntimeSupabasePublicConfig({
      NEXT_PUBLIC_SUPABASE_URL: "https://project.supabase.co",
      NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "sb_publishable_test"
    } as NodeJS.ProcessEnv)).toEqual({
      url: "https://project.supabase.co",
      anonKey: "sb_publishable_test"
    });

    expect(getConfiguredOAuthProviders({
      NEXT_PUBLIC_OAUTH_PROVIDERS: "google, apple",
      NEXT_PUBLIC_SUPABASE_URL: "https://project.supabase.co",
      SUPABASE_SERVICE_ROLE_KEY: "service-role"
    } as NodeJS.ProcessEnv)).toEqual(["google", "apple"]);

    expect(getConfiguredOAuthProviders({
      NEXT_PUBLIC_OAUTH_PROVIDERS: "none",
      NEXT_PUBLIC_SUPABASE_URL: "https://project.supabase.co",
      SUPABASE_SERVICE_ROLE_KEY: "service-role"
    } as NodeJS.ProcessEnv)).toEqual([]);

    expect(getRequestAuthOrigin({
      headers: new Headers({ host: "127.0.0.1:3001" }),
      env: { NODE_ENV: "development", NEXT_PUBLIC_APP_URL: "http://localhost:3001" } as NodeJS.ProcessEnv
    })).toBe("http://127.0.0.1:3001");

    expect(getRequestAuthOrigin({
      headers: new Headers({ "x-forwarded-host": "www.frictionfree.co", "x-forwarded-proto": "https" }),
      env: { NODE_ENV: "production", NEXT_PUBLIC_APP_URL: "https://frictionfree.co" } as NodeJS.ProcessEnv
    })).toBe("https://www.frictionfree.co");

    expect(getRequestAuthOrigin({
      headers: new Headers({ host: "evil.example", "x-forwarded-proto": "https" }),
      env: { NODE_ENV: "production", NEXT_PUBLIC_APP_URL: "https://frictionfree.co" } as NodeJS.ProcessEnv
    })).toBe("https://frictionfree.co");
  });

  it("starts Google OAuth on the active origin and attaches PKCE cookies", async () => {
    globalThis.fetch = vi.fn(async () => new Response(JSON.stringify({ external: { google: true } }), { status: 200 })) as typeof fetch;
    routeMocks.cookiePairs = [{ name: "sb-pkce-code-verifier", value: "verifier-123", options: { path: "/" } }];
    routeMocks.signInWithOAuth.mockResolvedValue({
      data: { url: "https://accounts.google.com/o/oauth2/v2/auth?client_id=abc" },
      error: null
    });

    const response = await oauthStart(new NextRequest("http://127.0.0.1:3001/auth/oauth?provider=google&next=/dashboard/orders&from=login", {
      headers: { host: "127.0.0.1:3001" }
    }));

    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toBe("https://accounts.google.com/o/oauth2/v2/auth?client_id=abc");
    expect(response.cookies.get("sb-pkce-code-verifier")?.value).toBe("verifier-123");
    expect(routeMocks.signInWithOAuth).toHaveBeenCalledWith({
      provider: "google",
      options: {
        redirectTo: "http://127.0.0.1:3001/auth/callback?next=%2Fdashboard%2Forders",
        queryParams: { prompt: "select_account" }
      }
    });
  });

  it("returns friendly errors and sets session cookies in /auth/callback", async () => {
    const canceled = await oauthCallback(new NextRequest("http://127.0.0.1:3001/auth/callback?error=access_denied&next=/sell", {
      headers: { host: "127.0.0.1:3001" }
    }));
    expect(canceled.status).toBe(307);
    expect(canceled.headers.get("location")).toContain("/login?next=%2Fsell&authError=Google+sign-in+was+canceled.");

    routeMocks.cookiePairs = [{ name: "sb-access-token", value: "jwt-token", options: { path: "/" } }];
    routeMocks.exchangeCodeForSession.mockResolvedValue({ error: null });

    const confirmed = await oauthCallback(new NextRequest("http://127.0.0.1:3001/auth/callback?code=oauth-code&next=/dashboard", {
      headers: { host: "127.0.0.1:3001" }
    }));
    expect(confirmed.status).toBe(307);
    expect(confirmed.headers.get("location")).toBe("http://127.0.0.1:3001/dashboard");
    expect(confirmed.cookies.get("sb-access-token")?.value).toBe("jwt-token");
  });
});
