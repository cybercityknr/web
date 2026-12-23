import { NextResponse } from "next/server";
import { ADMIN_COOKIE, adminPassword, sessionToken } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const expected = adminPassword();
    if (expected === null) {
      return NextResponse.json(
        {
          error:
            "Admin login is switched off until you set ADMIN_PASSWORD in Vercel → Settings → Environment Variables (then Redeploy).",
        },
        { status: 403 },
      );
    }
    const { password } = await req.json();
    if (String(password ?? "").trim() !== expected) {
      return NextResponse.json(
        {
          error:
            "Incorrect password. Type exactly the ADMIN_PASSWORD saved in Vercel (capital letters matter). If you changed it in Vercel, press Redeploy first.",
        },
        { status: 401 },
      );
    }
    const res = NextResponse.json({ ok: true });
    res.cookies.set(ADMIN_COOKIE, sessionToken(), {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Bad request." }, { status: 400 });
  }
}
