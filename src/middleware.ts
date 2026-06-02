import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const token = request.cookies.get("token")?.value;

  // const isProtectedRoute = request.nextUrl.pathname.startsWith("/volunteer");
  const isLoginPage = request.nextUrl.pathname.startsWith("/login");

  // if (isProtectedRoute && !token) {
  //   return NextResponse.redirect(new URL("/login", request.url));
  // }

  // if (isLoginPage && token) {
  //   return NextResponse.redirect(new URL("/volunteer", request.url));
  // }

  return NextResponse.next();
}

export const config = {
  matcher: ["/volunteer/:path*", "/login"],
};