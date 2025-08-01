import { NextResponse } from "next/server";

export function middleware(req) {
  const accessToken = req.cookies.get("access_token")?.value;
  const { pathname } = req.nextUrl;

  if (pathname.startsWith("/(auth)")) {
    return NextResponse.next();
  }

  if (!accessToken) {
    return NextResponse.redirect(new URL("/authentication/sign-in", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/(dashboard)/:path*",
  ],
};