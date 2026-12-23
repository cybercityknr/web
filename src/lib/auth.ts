import { createHash } from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "cc_admin_session";

/**
 * Admin password for the update panel.
 *
 * - Set ADMIN_PASSWORD in your hosting environment variables (Vercel →
 *   Settings → Environment Variables).
 * - On Vercel there is NO default password: until ADMIN_PASSWORD is set, the
 *   admin login is disabled so a public repository can never expose customer data.
 * - On your own computer (not Vercel) the default "cybercity123" is used for testing.
 */
export function adminPassword(): string | null {
  // trim(): a space or line-break copied into the hosting setting must not lock the owner out.
  const fromEnv = process.env.ADMIN_PASSWORD?.trim();
  if (fromEnv) return fromEnv;
  if (process.env.VERCEL) return null;
  return "cybercity123";
}

export function sessionToken(): string {
  return createHash("sha256")
    .update(`cyber-city::${adminPassword() ?? "disabled"}`)
    .digest("hex");
}

export async function isAdmin(): Promise<boolean> {
  if (adminPassword() === null) return false;
  const store = await cookies();
  return store.get(ADMIN_COOKIE)?.value === sessionToken();
}
