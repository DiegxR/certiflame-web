import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import jwt from "jsonwebtoken";

const DASHBOARD_BY_ROLE: Record<string, string> = {
  admin: "/dashboard/admin",
  superadmin: "/dashboard/superadmin",
  supervisor: "/dashboard/supervisor",
};

const ALLOWED_ROLES = ["admin", "superadmin", "supervisor"];

const AUTH_ROUTES = ["/"];
const DASHBOARD_ROUTE = "/dashboard";

interface JwtPayload {
  sub: string;
  email: string;
  username: string;
  role: string;
}

const getUserFromToken = (token: string): { id: string; role: string } | null => {
  try {
    const decoded = jwt.decode(token) as JwtPayload;
    if (decoded && decoded.role) {
      return { id: decoded.sub, role: decoded.role };
    }
    return null;
  } catch (error) {
    console.error("[proxy] Failed to decode token:", (error as Error).message);
    return null;
  }
};

const getDashboardByRole = (role: string | undefined): string | null => {
  const normalized = (role ?? "").toLowerCase();
  if (!ALLOWED_ROLES.includes(normalized)) return null;
  return DASHBOARD_BY_ROLE[normalized] ?? DASHBOARD_ROUTE;
};

const isValidToken = (token: string | undefined): token is string =>
  !!token && token !== "undefined" && token !== "null" && token.length > 10;

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const rawToken = request.cookies.get("token")?.value;

  const isDashboardRoute = pathname === DASHBOARD_ROUTE;
  const isLoginRoute = AUTH_ROUTES.includes(pathname);

  if (!isValidToken(rawToken)) {
    if (pathname.startsWith(DASHBOARD_ROUTE)) {
      return NextResponse.redirect(new URL("/", request.url));
    }
    return NextResponse.next();
  }

  const me = getUserFromToken(rawToken);

  if (!me) {
    if (pathname.startsWith(DASHBOARD_ROUTE)) {
      const res = NextResponse.redirect(new URL("/", request.url));
      res.cookies.delete("token");
      return res;
    }
    return NextResponse.next();
  }

  const role = me.role.toLowerCase();

  if (!ALLOWED_ROLES.includes(role)) {
    if (pathname.startsWith(DASHBOARD_ROUTE)) {
      const res = NextResponse.redirect(new URL("/", request.url));
      res.cookies.delete("token");
      return res;
    }
    return NextResponse.next();
  }

  const dashboardPath = getDashboardByRole(role);

  if (isLoginRoute) {
    return NextResponse.redirect(new URL(dashboardPath!, request.url));
  }

  if (isDashboardRoute) {
    return NextResponse.redirect(new URL(dashboardPath!, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/dashboard/:path*"],
};
