import { NextRequest } from "next/server";
import { default_locale, locale_prefix, locales } from "./config";
import createIntlMiddleware from "next-intl/middleware";

export default async function middleware(request: NextRequest) {
  // Start of Intl Middleware
  const intlMiddleware = createIntlMiddleware({
    locales,
    defaultLocale: default_locale,
    localePrefix: locale_prefix,
  });

  const response = intlMiddleware(request);
  // End of Intl Middleware

  return response;
}

export const config = {
  matcher: ["/((?!api|static|.*\\..*|_next|favicon.ico|robots.txt).*)"],
};
