import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || "super-secret-jwt-key");

export async function middleware(req: NextRequest) {
  const token = req.cookies.get("token")?.value;
  const { pathname } = req.nextUrl;

  // Protect customer routes
  if (pathname.startsWith("/customer/")) {
    const parts = pathname.split("/");
    // e.g. ["", "customer", "team-slug", "dashboard"]
    const teamSlug = parts[2];
    const page = parts[3];

    // Let them access the login page
    if (page === "login") {
      if (token) {
        try {
          const { payload } = await jwtVerify(token, JWT_SECRET);
          if (payload.teamSlug === teamSlug) {
            // Already logged in to this team, go to dashboard
            return NextResponse.redirect(new URL(`/customer/${teamSlug}/dashboard`, req.url));
          }
        } catch (e) {
          // Token invalid, clear it or ignore and let them login
        }
      }
      return NextResponse.next();
    }

    // Require auth for other customer routes
    if (!token) {
      return NextResponse.redirect(new URL("/login", req.url));
    }

    try {
      const { payload } = await jwtVerify(token, JWT_SECRET);

      // Check if they are accessing the correct team's pages
      if (payload.teamSlug !== teamSlug) {
        // They are trying to access a team they are not logged into
        return NextResponse.redirect(new URL(`/customer/${teamSlug}/login`, req.url));
      }

      return NextResponse.next();
    } catch (e) {
      // Token invalid
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/customer/:path*"],
};
