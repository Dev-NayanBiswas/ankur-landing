export const LOCALES = ["en", "bn"] as const;

export type Locale = (typeof LOCALES)[number];

export const LANG_COOKIE = "ankur_lang";

export const LANG_MAX_AGE = 60 * 60 * 24 * 365;

export function parseLocale(value: string | undefined | null): Locale {
  if (!value) return "en";
  let decoded = value.trim();
  try {
    decoded = decodeURIComponent(decoded);
  } catch {
    decoded = value.trim();
  }
  return decoded === "bn" ? "bn" : "en";
}

export function serializeLangCookie(locale: Locale): string {
  return `${LANG_COOKIE}=${locale}; Path=/; Max-Age=${LANG_MAX_AGE}; SameSite=Lax`;
}

export function flattenLeaves(value: unknown, prefix = ""): string[] {
  if (Array.isArray(value)) {
    return value.flatMap((item, index) => flattenLeaves(item, `${prefix}[${index}]`));
  }
  if (value !== null && typeof value === "object") {
    return Object.keys(value)
      .sort()
      .flatMap((key) => {
        const next = prefix ? `${prefix}.${key}` : key;
        return flattenLeaves((value as Record<string, unknown>)[key], next);
      });
  }
  return [prefix];
}

export function emptyStringLeaves(value: unknown, prefix = ""): string[] {
  if (typeof value === "string") {
    return value.trim() ? [] : [prefix || "(root)"];
  }
  if (Array.isArray(value)) {
    return value.flatMap((item, index) => emptyStringLeaves(item, `${prefix}[${index}]`));
  }
  if (value !== null && typeof value === "object") {
    return Object.entries(value).flatMap(([key, child]) => {
      const next = prefix ? `${prefix}.${key}` : key;
      return emptyStringLeaves(child, next);
    });
  }
  return [];
}
