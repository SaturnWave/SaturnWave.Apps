import type { PrivacyPolicy } from "../../policy";
import type { Language } from "../../site";
import { de } from "./de";
import { en } from "./en";
import { es } from "./es";
import { fr } from "./fr";
import { id } from "./id";
import { it } from "./it";
import { ja } from "./ja";
import { ko } from "./ko";
import { ptBR } from "./pt-BR";
import { ru } from "./ru";
import { tr } from "./tr";
import { zhHans } from "./zh-Hans";
import { zhHant } from "./zh-Hant";

/** The site's languages that Museum Puzzle is played in. */
type GameLanguage = Exclude<Language, "pl">;

/**
 * Museum Puzzle's policy in every language of the game. The English text is the original: a change starts there and goes
 * into all the others the same day, with the same sections and paragraphs. Settings and buttons are called what the game
 * calls them in that language.
 */
export const museumPuzzlePrivacy: Record<GameLanguage, PrivacyPolicy> = {
  en,
  id,
  de,
  es,
  fr,
  it,
  "pt-BR": ptBR,
  ru,
  tr,
  ja,
  ko,
  "zh-Hans": zhHans,
  "zh-Hant": zhHant,
};
