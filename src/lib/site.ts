const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://getankur.ai";

export const SITE_URL = configuredSiteUrl.replace(/\/$/, "");

export const TITLE =
  "Ankur | AI School Management for English-Medium Schools in Bangladesh";

export const DESCRIPTION =
  "School management and personalized learning for English-medium schools in Bangladesh. Ankur runs the school so each student gets what they need.";

export const LOGIN_URL = "https://app.getankur.ai/login";
export const WHATSAPP_URL = "https://wa.me/8801975053808";
export const PHONE_TEL = "+8801975053808";
export const PHONE_DISPLAY = "+880 1975-053808";
export const EMAIL_SALES = "sales@getankur.ai";
export const EMAIL_HELLO = "hello@getankur.ai";
export const ADDRESS = [
  "34 Awal Center, Kemal Ataturk",
  "Banani C/A, Dhaka-1213",
] as const;
export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=34%20Awal%20Center%2C%20Kemal%20Ataturk%2C%20Banani%20C%2FA%2C%20Dhaka-1213";
export const THEME_COLOR = "#052E2B";

export const SCHOOLS = [
  "Capstone International",
  "Cherry Blossoms International",
  "Cosmopolitan Laboratory Institute",
  "Don Bosco School & College",
  "Mirpur Public School",
  "Western Pre Cadet",
] as const;
