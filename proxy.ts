import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_HEADER, PATH_HEADER, localeFromPath, localeRoute, withoutLocale } from "./lib/locale-path";

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const route = localeRoute(pathname, request.headers.get("accept-language"));
  if (route.redirect) {
    const url = request.nextUrl.clone();
    url.pathname = route.redirect;
    // `/` depends on Accept-Language, so it must not be cached as a permanent hop.
    const languageRoot = !localeFromPath(pathname) && withoutLocale(pathname) === "/";
    const response = NextResponse.redirect(url, languageRoot ? 302 : 308);
    if (languageRoot) response.headers.set("Vary", "Accept-Language");
    return response;
  }
  const headers = new Headers(request.headers);
  headers.set(LOCALE_HEADER, route.locale);
  headers.set(PATH_HEADER, request.nextUrl.pathname + request.nextUrl.search);
  return NextResponse.next({ request: { headers } });
}
export const config = {
  matcher: ["/((?!api(?:/|$)|_next(?:/|$)|.*\\.[^/]+$).*)"],
};
