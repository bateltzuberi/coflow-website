import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_HEADER, PATH_HEADER, localeRoute } from "./lib/locale-path";
import { plan2027Redirect } from "./lib/plan-2027-redirect";
import { SITE } from "./lib/site";

export function proxy(request: NextRequest) {
  // coflow.social/2027 is the studio's yearly planning questionnaire.
  const plan = plan2027Redirect(request.nextUrl.pathname, request.nextUrl.search, SITE.studioAppUrl);
  if (plan) return NextResponse.redirect(plan, 307);
  const route = localeRoute(request.nextUrl.pathname);
  if (route.redirect) {
    const url = request.nextUrl.clone();
    url.pathname = route.redirect;
    return NextResponse.redirect(url, 308);
  }
  const headers = new Headers(request.headers);
  headers.set(LOCALE_HEADER, route.locale);
  headers.set(PATH_HEADER, request.nextUrl.pathname + request.nextUrl.search);
  return NextResponse.next({ request: { headers } });
}
export const config = {
  matcher: ["/((?!api(?:/|$)|_next(?:/|$)|.*\\.[^/]+$).*)"],
};
