import { NextRequest, NextResponse } from "next/server";
import { COOKIE, readSessionToken } from "@/lib/session";

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const token = req.cookies.get(COOKIE)?.value;
  const session = await readSessionToken(token);

  let res: NextResponse;
  if (session || pathname === "/admin/login") {
    res = NextResponse.next();
  } else if (pathname.startsWith("/api/")) {
    res = NextResponse.json({ error: "Session expirée ou absente." }, { status: 401 });
  } else {
    const login = `/admin/login${token ? "?expired=1" : ""}`;
    res = req.headers.has("next-action")
      // Une action serveur attend cet en-tête pour changer de page.
      ? new NextResponse(null, { status: 401, headers: { "x-action-redirect": "/admin/login?expired=1" } })
      : NextResponse.redirect(new URL(login, req.url), req.method === "GET" || req.method === "HEAD" ? 307 : 303);
  }

  if (token && !session) res.cookies.set(COOKIE, "", { path: "/", maxAge: 0, httpOnly: true, sameSite: "lax" });
  res.headers.set("Cache-Control", "private, no-store");
  return res;
}

export const config = { matcher: ["/admin/:path*", "/api/admin/:path*"] };
