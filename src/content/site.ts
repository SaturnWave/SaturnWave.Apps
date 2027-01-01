/** The developer behind the games: one site, one contact, one app-ads.txt for every game. */
export const site = {
  developer: "SaturnWave",
  /** Where the site lives. Moving to a domain of its own changes this line (and the links in the store listings). */
  url: "https://saturn-wave-apps.vercel.app",
  /** The address players and stores write to (the owner named it on 2026-10-28). */
  contactEmail: "saturnwave.apps@gmail.com",
} as const;

/**
 * The languages a game's policy can be read in, in the order the pages list them: English, then the rest by their own
 * names. The codes are the ones the games use themselves and they are part of a policy's address, which the games open:
 * they never change.
 */
export const languages = ["en", "id", "de", "es", "fr", "it", "pl", "pt-BR", "tr", "ru", "ja", "ko", "zh-Hans", "zh-Hant"] as const;
export type Language = (typeof languages)[number];

export const languageNames: Record<Language, string> = {
  en: "English",
  id: "Bahasa Indonesia",
  de: "Deutsch",
  es: "Español",
  fr: "Français",
  it: "Italiano",
  pl: "Polski",
  "pt-BR": "Português (Brasil)",
  tr: "Türkçe",
  ru: "Русский",
  ja: "日本語",
  ko: "한국어",
  "zh-Hans": "简体中文",
  "zh-Hant": "繁體中文",
};

/** The languages of a game's own page: it is in English, with a line in Turkish. */
export const pageLanguages = ["en", "tr"] as const satisfies readonly Language[];
export type PageLanguage = (typeof pageLanguages)[number];
