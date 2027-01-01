import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GameFilm } from "@/components/GameFilm";
import { Picture } from "@/components/Picture";
import { PlayLink } from "@/components/PlayLink";
import { artwork } from "@/content/artwork";
import { availableGames, gameBySlug, games, policyAddress } from "@/content/games";
import { languageNames, pageLanguages, site } from "@/content/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return games.map((game) => ({ slug: game.slug }));
}

export async function generateMetadata({ params }: PageProps<"/games/[slug]">): Promise<Metadata> {
  const game = gameBySlug((await params).slug);
  if (!game) return {};
  const art = artwork[game.slug];
  return {
    title: game.name.en,
    description: game.summary.en,
    openGraph: {
      title: game.name.en,
      description: game.summary.en,
      siteName: site.developer,
      images: art && [{ url: art.icon.src, alt: `${game.name.en} icon` }],
    },
  };
}

export default async function GamePage({ params }: PageProps<"/games/[slug]">) {
  const game = gameBySlug((await params).slug);
  if (!game) notFound();
  const art = artwork[game.slug];
  // The first screenshot already stands large at the top, unless a clip plays there.
  const furtherScreenshots = art?.screenshots.slice(art.clip ? 0 : 1) ?? [];
  const otherGames = availableGames.filter((other) => other !== game);
  // The policy's own page lists every language it is published in.
  const linkedPolicies = pageLanguages.filter((language) => game.privacy[language] !== undefined);

  return (
    <>
      <article>
        <div className={`game look-${game.look}`}>
          <div className="film">
            <GameFilm game={game} screens={1} />
          </div>
          <div className="game-text">
            <h1>{game.name.en}</h1>
            {game.workingTitle && <p className="working-title">Working title</p>}
            <p className="game-summary">{game.summary.en}</p>
            <p lang="tr">
              {game.name.tr}: {game.summary.tr}
            </p>
            <div className="links">
              <PlayLink game={game} />
              {linkedPolicies.map((language) => (
                <Link key={language} href={policyAddress(game, language)} hrefLang={language}>
                  Privacy policy{language !== "en" && <span lang={language}> ({languageNames[language]})</span>}
                </Link>
              ))}
              <Link href="/support/">How to reach us</Link>
            </div>
          </div>
        </div>
        {game.features && (
          <section className="features">
            <h2>In the game</h2>
            <ul>
              {game.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </section>
        )}
        {furtherScreenshots.length > 0 && (
          <ul className="screenshots" aria-label="Screenshots">
            {furtherScreenshots.map(({ image, alt }) => (
              <li key={image.src}>
                <Picture image={image} alt={alt} />
              </li>
            ))}
          </ul>
        )}
      </article>
      <nav className="other-games" aria-label="Other games">
        {otherGames.map((other) => (
          <Link key={other.slug} href={`/games/${other.slug}/`} className={`look-${other.look}`}>
            {other.name.en}
          </Link>
        ))}
      </nav>
    </>
  );
}
