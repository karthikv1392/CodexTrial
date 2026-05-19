import { auth } from "@/server/auth";
import { NextResponse } from "next/server";

const PROTECTED_PREFIXES = ["/learn", "/arena", "/patterns", "/gallery", "/profile"];

// Next.js 16: file is proxy.ts, export is named `proxy` (or default)
export default auth((req) => {
  const { pathname } = req.nextUrl;
  const isProtected = PROTECTED_PREFIXES.some((p) => pathname.startsWith(p));

  if (isProtected && !req.auth) {
    const url = req.nextUrl.clone();
    url.pathname = "/tracks";
    url.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
