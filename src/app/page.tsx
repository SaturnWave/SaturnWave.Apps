import Link from "next/link";
import { GameFilm } from "@/components/GameFilm";
import { PlayLink } from "@/components/PlayLink";
import { availableGames } from "@/content/games";

export default function Home() {
  return (
    <>
      <section className="intro">
        <h1>Puzzle games for Android</h1>
        <p>Made by SaturnWave, an independent developer in Edmonton, Canada.</p>
      </section>
      <ul className="panels">
        {availableGames.map((game) => (
          <li key={game.slug} className={`panel look-${game.look}`}>
            {/* The name below is the same link; this one is only a bigger target for a finger or a mouse. */}
            <Link href={`/games/${game.slug}/`} className="film" tabIndex={-1} aria-hidden="true">
              <GameFilm game={game} screens={3} />
            </Link>
            <div className="panel-text">
              <h2>
                <Link href={`/games/${game.slug}/`}>{game.name.en}</Link>
              </h2>
              <p className="panel-summary">{game.summary.en}</p>
              <div className="links">
                <PlayLink game={game} />
                <Link href={`/games/${game.slug}/privacy/`}>Privacy policy</Link>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
