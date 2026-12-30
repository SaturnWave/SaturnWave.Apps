import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PlayLink } from "@/components/PlayLink";
import { artwork } from "@/content/artwork";
import { gameBySlug, games, policyLanguages } from "@/content/games";
import { languageNames, site } from "@/content/site";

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

  return (
    <article className="game">
      <header className="game-header">
        {art && <Image src={art.icon} alt="" className="icon" />}
        <h1>
          {game.name.en}
          {game.workingTitle && <span className="badge">working title</span>}
        </h1>
      </header>
      <p className="lead">{game.summary.en}</p>
      <PlayLink game={game} />
      {art && (
        <ul className="shots" aria-label="Screenshots" tabIndex={0}>
          {art.screenshots.map(({ image, alt }) => (
            <li key={image.src}>
              <Image src={image} alt={alt} className="shot" />
            </li>
          ))}
        </ul>
      )}
      {game.features && (
        <>
          <h2>In the game</h2>
          <ul className="features">
            {game.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </>
      )}
      <p lang="tr" className="secondary">
        {game.name.tr}: {game.summary.tr}
      </p>
      <h2>Privacy policy</h2>
      <ul className="link-list">
        {policyLanguages(game).map((language) => (
          <li key={language}>
            <Link href={`/games/${game.slug}/privacy/${language}/`} hrefLang={language}>
              {languageNames[language]}
            </Link>
          </li>
        ))}
      </ul>
      <h2>Support</h2>
      <p>
        <Link href="/support/">How to reach us</Link>
      </p>
    </article>
  );
}
