import { NextResponse, type NextRequest } from 'next/server';
import { auth } from '@/shared/lib/auth';

export async function proxy(request: NextRequest) {
  const { pathname, origin } = request.nextUrl;
  
  // 1. Actually verify the session (uses cache by default if enabled in auth.ts)
  const session = await auth.api.getSession({
    headers: request.headers,
  });

  const isAuthPage = pathname.startsWith('/login') || pathname.startsWith('/signup');
  const isProtectedPage =
    pathname.startsWith('/dashboard') ||
    pathname.startsWith('/settings') ||
    pathname.startsWith('/users');

  // 2. If no session and trying to access a protected route
  if (!session) {
    if (isProtectedPage) {
      const loginUrl = new URL('/login', origin);
      // Persist the intended destination for a better UX
      loginUrl.searchParams.set('redirectTo', pathname);
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next();
  }

  // 3. If session exists and trying to access an auth route
  if (isAuthPage) {
    return NextResponse.redirect(new URL('/dashboard', origin));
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
     * - favicon.ico, icon, og.jpg (static public files)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|icon|og.jpg|robots.txt|sitemap.xml).*)',
  ],
};