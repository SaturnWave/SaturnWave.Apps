import Image from "next/image";
import Link from "next/link";
import { PlayLink } from "@/components/PlayLink";
import { artwork } from "@/content/artwork";
import { availableGames } from "@/content/games";

export default function Home() {
  return (
    <>
      <section className="intro">
        <h1>Puzzle games for Android</h1>
        <p className="lead">Made by SaturnWave, an independent developer in Edmonton, Canada.</p>
      </section>
      {availableGames.map((game) => {
        const art = artwork[game.slug];
        return (
          <section key={game.slug} className="feature" aria-labelledby={game.slug}>
            <div className="feature-text">
              {art && <Image src={art.icon} alt="" className="icon" />}
              <h2 id={game.slug}>
                <Link href={`/games/${game.slug}/`}>{game.name.en}</Link>
              </h2>
              <p>{game.summary.en}</p>
              <PlayLink game={game} />
              <p className="feature-links">
                <Link href={`/games/${game.slug}/`}>About {game.name.en}</Link>
                <Link href={`/games/${game.slug}/privacy/`}>Privacy policy</Link>
              </p>
            </div>
            {art && (
              <div className="feature-shots">
                {art.screenshots.slice(0, 2).map(({ image, alt }) => (
                  <Image key={image.src} src={image} alt={alt} className="shot" />
                ))}
              </div>
            )}
          </section>
        );
      })}
    </>
  );
}
