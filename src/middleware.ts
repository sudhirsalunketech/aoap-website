import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { NextRequest, NextResponse } from "next/server";

const intlMiddleware = createMiddleware(routing);

export default function middleware(request: NextRequest) {
  // Intercept OAuth redirect: if any URL has ?token=..., redirect to /en/callback
  // This MUST run before intlMiddleware, which strips query params on locale redirect
  // Skip if already on the callback page to avoid infinite redirect loop
  const { pathname } = request.nextUrl;
  if (!pathname.includes("/callback") && request.url.includes("token=")) {
    const parsed = new URL(request.url);
    const token = parsed.searchParams.get("token");
    if (token) {
      const callbackUrl = new URL("/en/callback", request.url);
      callbackUrl.searchParams.set("token", token);
      return NextResponse.redirect(callbackUrl);
    }
  }

  return intlMiddleware(request);
}

export const config = {
  // Match all pathnames except for
  // - … if they start with `/api`, `/_next` or `/_vercel`
  // - … the ones containing a dot (e.g. `favicon.ico`)
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
