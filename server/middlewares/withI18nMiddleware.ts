import { default_locale, locale_prefix, locales } from "@/config";
import createMiddleware from "next-intl/middleware";
import { NextRequest } from "next/server";

const intlMiddleware = createMiddleware({
  locales,
  defaultLocale: default_locale,
  localePrefix: locale_prefix,
});

export default function withI18nMiddleware() {
  return async (request: NextRequest): Promise<Response> => {
    return intlMiddleware(request);
  };
}
