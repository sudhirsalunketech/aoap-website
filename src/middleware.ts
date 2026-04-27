import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { NextRequest, NextResponse } from "next/server";

const intlMiddleware = createMiddleware(routing);

function isAuthCallbackTokenRedirectPath(pathname: string): boolean {
  const p = pathname.toLowerCase();
  // OAuth/magic-link handler only — not password-reset links (?token=jwt).
  if (p.includes("/callback")) return false;
  if (p.includes("resetpassword")) return false;
  return true;
}

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (
    isAuthCallbackTokenRedirectPath(pathname) &&
    request.url.includes("token=")
  ) {
    const parsed = new URL(request.url);
    const token = parsed.searchParams.get("token");
    if (token) {
      const callbackUrl = new URL("/callback", request.url);
      callbackUrl.searchParams.set("token", token);
      return NextResponse.redirect(callbackUrl);
    }
  }

  const response = intlMiddleware(request);

  // Ensure page responses remain indexable for search engines.
  response.headers.set("x-robots-tag", "index, follow");

  return response;
}

export const config = {
  // Match all pathnames except for
  // - … if they start with `/api`, `/_next` or `/_vercel`
  // - … the ones containing a dot (e.g. `favicon.ico`)
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
