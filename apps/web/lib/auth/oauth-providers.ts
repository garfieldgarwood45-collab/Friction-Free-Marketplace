import { publicEnv } from "@/lib/env";
import { isLocalDevelopmentHost } from "@/lib/auth/dev-bypass";
import { isLiveDatabaseConfigured } from "@/lib/marketplace/demo-mode";

export type OAuthProvider = "google" | "apple";
export type OAuthProviderStatus = "enabled" | "disabled" | "unknown";

function preferRuntime(value: string | undefined, fallback?: string) {
  const trimmed = value?.trim();
  if (trimmed && !/placeholder/i.test(trimmed)) return trimmed;
  return fallback;
}

export function getRuntimeSupabasePublicConfig(env: NodeJS.ProcessEnv = process.env) {
  return {
    url: preferRuntime(env.NEXT_PUBLIC_SUPABASE_URL, publicEnv.NEXT_PUBLIC_SUPABASE_URL) ?? "",
    anonKey: preferRuntime(env.NEXT_PUBLIC_SUPABASE_ANON_KEY, env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY)
      ?? preferRuntime(publicEnv.NEXT_PUBLIC_SUPABASE_ANON_KEY)
      ?? ""
  };
}

export function getConfiguredOAuthProviders(env: NodeJS.ProcessEnv = process.env): OAuthProvider[] {
  const raw = env.NEXT_PUBLIC_OAUTH_PROVIDERS ?? publicEnv.NEXT_PUBLIC_OAUTH_PROVIDERS ?? "";
  if (raw.trim().toLowerCase() === "none" || raw.trim().toLowerCase() === "off") {
    return [];
  }
  const configured = raw
    .split(",")
    .map((value) => value.trim().toLowerCase())
    .filter((value): value is OAuthProvider => value === "google" || value === "apple");
  if (configured.length > 0) return Array.from(new Set(configured));
  return isLiveDatabaseConfigured(env) ? ["google"] : [];
}

function originFrom(value: string | null | undefined) {
  if (!value) return null;
  try {
    return new URL(value).origin;
  } catch {
    return null;
  }
}

function stripWww(hostname: string) {
  return hostname.toLowerCase().replace(/^www\./, "");
}

/**
 * Resolves the safe public origin for OAuth callbacks and post-auth redirects.
 * Keeping the host aligned with the active browser origin (for example 127.0.0.1 vs localhost,
 * or apex vs www) ensures the PKCE code_verifier and session cookies share the same host.
 */
export function getRequestAuthOrigin({
  requestUrl,
  headers,
  env = process.env
}: {
  requestUrl?: string | URL | null;
  headers?: { get(name: string): string | null } | null;
  env?: NodeJS.ProcessEnv;
}) {
  const configuredOrigin = originFrom(preferRuntime(env.NEXT_PUBLIC_APP_URL, publicEnv.NEXT_PUBLIC_APP_URL)) ?? "http://localhost:3001";
  const configuredUrl = new URL(configuredOrigin);

  const forwardedHost = headers?.get("x-forwarded-host")?.split(",")[0]?.trim();
  const hostHeader = forwardedHost || headers?.get("host")?.split(",")[0]?.trim();
  const forwardedProto = headers?.get("x-forwarded-proto")?.split(",")[0]?.trim();

  let candidateOrigin: string | null = null;
  if (hostHeader) {
    const fallbackProto = isLocalDevelopmentHost(hostHeader.split(":")[0] ?? "") ? "http" : configuredUrl.protocol.replace(":", "");
    const proto = forwardedProto === "http" || forwardedProto === "https" ? forwardedProto : fallbackProto;
    candidateOrigin = originFrom(`${proto}://${hostHeader}`);
  } else if (requestUrl) {
    candidateOrigin = originFrom(typeof requestUrl === "string" ? requestUrl : requestUrl.toString());
  }

  if (!candidateOrigin) return configuredOrigin;
  const candidateUrl = new URL(candidateOrigin);

  const localAllowed =
    (env.NODE_ENV !== "production" && env.VERCEL !== "1") ||
    isLocalDevelopmentHost(configuredUrl.hostname);

  if (localAllowed && isLocalDevelopmentHost(candidateUrl.hostname)) {
    return candidateUrl.origin;
  }

  if (
    candidateUrl.protocol === configuredUrl.protocol &&
    stripWww(candidateUrl.hostname) === stripWww(configuredUrl.hostname) &&
    candidateUrl.port === configuredUrl.port
  ) {
    return candidateUrl.origin;
  }

  return configuredOrigin;
}

export async function checkOAuthProviderStatus(
  provider: OAuthProvider,
  supabaseUrl: string,
  anonKey: string,
  request: typeof fetch = fetch
): Promise<OAuthProviderStatus> {
  try {
    const response = await request(new URL("/auth/v1/settings", supabaseUrl), {
      headers: { apikey: anonKey },
      cache: "no-store",
      signal: AbortSignal.timeout(2500)
    });
    if (!response.ok) return "unknown";
    const settings = await response.json() as { external?: Record<string, unknown> };
    if (!settings.external || typeof settings.external !== "object") return "unknown";
    return settings.external[provider] === true ? "enabled" : "disabled";
  } catch {
    return "unknown";
  }
}

export async function isAuthOAuthProviderEnabled(
  provider: OAuthProvider,
  supabaseUrl: string,
  anonKey: string,
  request: typeof fetch = fetch
) {
  return (await checkOAuthProviderStatus(provider, supabaseUrl, anonKey, request)) === "enabled";
}
