export type Locale = "he" | "en";
export const SUPPORTED_LOCALES = ["he", "en"] as const;
/** Unprefixed legacy URLs other than `/` still resolve to Hebrew. */
export const DEFAULT_LOCALE: Locale = "he";
/** `/` with no Hebrew preference, including crawlers that send no Accept-Language. */
export const ROOT_FALLBACK_LOCALE: Locale = "en";
export const LOCALE_HEADER = "x-coflow-locale";
export const PATH_HEADER = "x-coflow-path";

export function localeFromPath(path: string): Locale | null {
  const first = path.split(/[/?#]/)[1];
  return first === "he" || first === "en" ? first : null;
}
export function withoutLocale(path: string): string {
  return localeFromPath(path) ? path.replace(/^\/(he|en)(?=\/|\?|#|$)/, "") || "/" : path;
}
export function localizedPath(path: string, locale: Locale): string {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  const bare = withoutLocale(path).replace(/^\/(?=[?#])/, "");
  const pathname = bare.split(/[?#]/)[0];
  if (/\.[^/]+$/.test(pathname) || /^\/(api|_next)(\/|$)/.test(pathname)) return bare;
  return `/${locale}${bare === "/" ? "" : bare.startsWith("/") || bare.startsWith("?") || bare.startsWith("#") ? bare : `/${bare}`}`;
}

/** Hebrew only when it is the visitor's preferred language; everyone else gets English. */
export function localeFromAcceptLanguage(header: string | null | undefined): Locale {
  if (!header?.trim()) return ROOT_FALLBACK_LOCALE;
  const ranked = header.split(",").map((part, index) => {
    const [rawTag, ...params] = part.trim().split(";");
    const tag = rawTag.trim().toLowerCase();
    let q = 1;
    for (const param of params) {
      const match = param.trim().match(/^q=([0-9.]+)$/i);
      if (match) q = Number(match[1]);
    }
    return { tag, q: Number.isFinite(q) ? q : 0, index };
  }).filter((entry) => entry.tag && entry.q > 0)
    .sort((a, b) => b.q - a.q || a.index - b.index);

  for (const { tag } of ranked) {
    if (tag === "*") return ROOT_FALLBACK_LOCALE;
    const primary = tag.split("-")[0];
    if (primary === "he" || primary === "iw") return "he";
    return ROOT_FALLBACK_LOCALE;
  }
  return ROOT_FALLBACK_LOCALE;
}

function isBareRoot(path: string): boolean {
  return !localeFromPath(path) && withoutLocale(path) === "/";
}

/** Where the language switcher should go. Comparison pages have no Hebrew twin. Blog indexes pair; articles do not, unless the page passes a translation. */
export function languageSwitchPath(path: string, next: Locale): string {
  const bare = withoutLocale(path);
  if (bare === "/blog") return localizedPath("/blog", next);
  if (bare.startsWith("/blog/")) return localizedPath("/blog", next);
  if (isEnglishOnlyPath(path)) return next === "he" ? "/he" : "/en";
  return localizedPath(path, next);
}

/** Comparison pages exist in English only. The blog exists in both languages. */
export function isEnglishOnlyPath(path: string): boolean {
  const bare = withoutLocale(path);
  return bare.startsWith("/compare/") || bare.startsWith("/alternatives/");
}

function isBlogPath(path: string): boolean {
  const bare = withoutLocale(path);
  return bare === "/blog" || bare.startsWith("/blog/");
}

/** Explicit /he and /en URLs keep their language. `/` follows Accept-Language. Other old links stay Hebrew. */
export function localeRoute(path: string, acceptLanguage?: string | null): { locale: Locale; path: string; redirect: string | null } {
  const bare = withoutLocale(path);
  const englishOnly = isEnglishOnlyPath(path);
  const locale = localeFromPath(path)
    ?? (isBareRoot(path) || isBlogPath(path) ? localeFromAcceptLanguage(acceptLanguage) : englishOnly ? "en" : DEFAULT_LOCALE);
  const aliases = ["/home", "/index", "/join", "/diagnosis", "/studio"];
  if (aliases.includes(bare)) return { locale, path: "/", redirect: localizedPath("/", locale) };
  return { locale, path: bare, redirect: localeFromPath(path) ? null : localizedPath(path, locale) };
}
