import type { PrivacyPolicy } from "../../policy";
import type { Language } from "../../site";
import { de } from "./de";
import { en } from "./en";
import { es } from "./es";
import { fr } from "./fr";
import { id } from "./id";
import { it } from "./it";
import { pl } from "./pl";
import { ptBR } from "./pt-BR";
import { ru } from "./ru";
import { tr } from "./tr";

/** The site's languages that Pastel Rows is played in. */
type GameLanguage = Exclude<Language, "ja" | "ko" | "zh-Hans" | "zh-Hant">;

/**
 * Pastel Rows' policy in every language of the game. The English text is the original: a change starts there and goes
 * into all the others the same day, with the same sections. Settings and buttons are called what the game calls them in
 * that language. The Turkish text names Türkiye first where the English one starts with Europe.
 */
export const pastelRowsPrivacy: Record<GameLanguage, PrivacyPolicy> = {
  en,
  id,
  de,
  es,
  fr,
  it,
  pl,
  "pt-BR": ptBR,
  ru,
  tr,
};
