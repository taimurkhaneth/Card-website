import { NextResponse, type NextRequest } from "next/server";

/** ?theme=royale or ?theme=classic remembers the choice in a cookie, for comparing the two looks. */
export function middleware(req: NextRequest) {
  const t = req.nextUrl.searchParams.get("theme");
  if (t !== "royale" && t !== "classic") return NextResponse.next();
  const url = req.nextUrl.clone();
  url.searchParams.delete("theme");
  const res = NextResponse.redirect(url);
  res.cookies.set("nr_theme", t, { path: "/", maxAge: 60 * 60 * 24 * 180, sameSite: "lax" });
  return res;
}

export const config = { matcher: ["/((?!_next|files|api|fonts|brand|.*\\.).*)"] };
