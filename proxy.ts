import { NextRequest, NextResponse } from "next/server";
import { verifySessionToken } from "./lib/auth";

const AUTH_COOKIE = "forme-auth-session";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isDashboard = pathname === "/dashboard" || pathname.startsWith("/dashboard/");
  const isPublicDashboardRoute =
    pathname === "/dashboard/login" || pathname === "/dashboard/logout";

  if (!isDashboard || isPublicDashboardRoute) return NextResponse.next();

  if (!verifySessionToken(request.cookies.get(AUTH_COOKIE)?.value)) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/dashboard/login";
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/dashboard/:path*",
};
