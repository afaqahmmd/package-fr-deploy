import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Routes that require authentication
const protectedRoutes = ["/profile", "/orders", "/checkout", "/wishlist"];

// Routes that require admin access
const adminRoutes = ["/admin"];

// Routes that should redirect to home if already authenticated
const authRoutes = ["/login", "/register"];

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Get auth token from cookies or local storage
    // Note: Since we're using zustand with localStorage, we need to check cookies
    const authStorage = request.cookies.get("auth-storage")?.value;

    let isAuthenticated = false;
    let isAdmin = false;

    if (authStorage) {
        try {
            const parsed = JSON.parse(authStorage);
            isAuthenticated = parsed.state?.isAuthenticated || false;
            isAdmin = parsed.state?.user?.is_admin || false;
        } catch (e) {
            // Invalid storage format
            isAuthenticated = false;
        }
    }

    // Check if route requires authentication
    const isProtectedRoute = protectedRoutes.some((route) =>
        pathname.startsWith(route)
    );

    // Check if route requires admin access
    const isAdminRoute = adminRoutes.some((route) =>
        pathname.startsWith(route)
    );

    // Check if it's an auth route (login/register)
    const isAuthRoute = authRoutes.some((route) =>
        pathname.startsWith(route)
    );

    // Redirect to login if accessing protected route without authentication
    // if (isProtectedRoute && !isAuthenticated) {
    //     const loginUrl = new URL("/login", request.url);
    //     loginUrl.searchParams.set("redirect", pathname);
    //     return NextResponse.redirect(loginUrl);
    // }

    // Redirect to home if accessing admin route without admin privileges
    if (isAdminRoute && (!isAuthenticated || !isAdmin)) {
        return NextResponse.redirect(new URL("/", request.url));
    }

    // Redirect to home if accessing auth routes while already authenticated
    if (isAuthRoute && isAuthenticated) {
        return NextResponse.redirect(new URL("/", request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - api (API routes)
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         */
        "/((?!api|_next/static|_next/image|favicon.ico).*)",
    ],
};