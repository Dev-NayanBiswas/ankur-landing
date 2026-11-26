import { bn } from "@/content/bn";
import { en } from "@/content/en";
import type { Messages } from "@/content/types";
import type { Locale } from "@/lib/i18n";

export const messages: Record<Locale, Messages> = { en, bn };

export function getMessages(locale: Locale): Messages {
  return messages[locale];
}
