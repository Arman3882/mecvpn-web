import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

const secret = process.env.JWT_SECRET!;

const secretKey = new TextEncoder().encode(secret);

async function isAuthenticated(token: string) {
  try {
    await jwtVerify(token, secretKey);
    return true;
  } catch {
    return false;
  }
}

export async function middleware(request: NextRequest) {
  const token = request.cookies.get("mec_session")?.value;

  const { pathname } = request.nextUrl;

  const isAuthPage =
    pathname === "/login" || pathname === "/register";

  const isDashboard =
    pathname.startsWith("/dashboard");

  const authenticated =
    token ? await isAuthenticated(token) : false;

  // Неавторизованный пользователь → login
  if (isDashboard && !authenticated) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Авторизованный пользователь → dashboard
  if (isAuthPage && authenticated) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/login", "/register"],
};