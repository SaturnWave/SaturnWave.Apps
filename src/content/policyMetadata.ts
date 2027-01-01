import type { Metadata } from "next";
import { nameIn, policyAddress, policyFor, policyLanguages, type Game } from "./games";
import type { Language } from "./site";

/**
 * What a policy's page tells browsers and search engines: its title, the one address of the text it shows (several
 * addresses show the English one), and where the same policy stands in its other languages.
 */
export function policyMetadata(game: Game, asked: Language): Metadata {
  const { language, policy } = policyFor(game, asked);
  return {
    title: `${policy.title} · ${nameIn(game, language)}`,
    alternates: {
      canonical: policyAddress(game, language),
      languages: {
        ...Object.fromEntries(policyLanguages(game).map((other) => [other, policyAddress(game, other)])),
        "x-default": policyAddress(game, "en"),
      },
    },
  };
}
