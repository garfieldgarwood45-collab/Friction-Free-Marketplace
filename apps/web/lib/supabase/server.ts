import { cookies } from "next/headers";
import type { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { getRuntimeSupabasePublicConfig } from "@/lib/auth/oauth-providers";

export async function createClient() {
  const cookieStore = await cookies();
  const { url, anonKey } = getRuntimeSupabasePublicConfig();

  return createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet: Array<{ name: string; value: string; options?: Record<string, unknown> }>) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        } catch {
          // Server Components cannot write cookies. proxy.ts calls auth.getUser()
          // and copies refreshed auth cookies onto the same NextResponse.
        }
      }
    }
  });
}

export function createRouteHandlerClient(request: NextRequest) {
  const { url, anonKey } = getRuntimeSupabasePublicConfig();
  const cookiesToApply = new Map<string, { name: string; value: string; options?: Record<string, unknown> }>();

  const supabase = createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet: Array<{ name: string; value: string; options?: Record<string, unknown> }>) {
        cookiesToSet.forEach(({ name, value, options }) => {
          request.cookies.set(name, value);
          cookiesToApply.set(name, { name, value, options });
        });
      }
    }
  });

  function applyCookies(response: NextResponse) {
    cookiesToApply.forEach(({ name, value, options }) => {
      response.cookies.set(name, value, options);
    });
    return response;
  }

  return { supabase, applyCookies };
}
