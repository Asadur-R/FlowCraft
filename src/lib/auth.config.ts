import type { NextAuthConfig } from 'next-auth';

/**
 * Edge-compatible auth configuration
 * This file must NOT import anything that requires Node.js APIs
 * (no database adapters, no bcrypt, etc.)
 */
export const authConfig: NextAuthConfig = {
  pages: {
    signIn: '/login',
    newUser: '/register',
    error: '/login',
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isAuthPage =
        nextUrl.pathname.startsWith('/login') ||
        nextUrl.pathname.startsWith('/register');
      const isApiRoute = nextUrl.pathname.startsWith('/api');
      const isPublicRoute =
        nextUrl.pathname === '/' ||
        nextUrl.pathname.startsWith('/api/webhooks');

      // Allow public routes
      if (isPublicRoute) return true;

      // Redirect logged-in users away from auth pages
      if (isAuthPage) {
        if (isLoggedIn) {
          return Response.redirect(new URL('/workflows', nextUrl));
        }
        return true;
      }

      // Protect API routes (except auth)
      if (isApiRoute && !nextUrl.pathname.startsWith('/api/auth')) {
        return isLoggedIn;
      }

      // Protect dashboard routes
      if (!isLoggedIn) {
        return false; // Redirects to signIn page
      }

      return true;
    },
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
    session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id as string;
      }
      return session;
    },
  },
  providers: [], // Providers added in auth.ts (not edge-compatible)
};
