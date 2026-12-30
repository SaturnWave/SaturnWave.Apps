import { artwork } from "@/content/artwork";
import type { Game } from "@/content/games";
import { Picture } from "./Picture";
import { PlaceholderScene } from "./PlaceholderScene";

/** What a game looks like in play, filling its box: its clip, else its first screenshots, else a drawing. */
export function GameFilm({ game, screens }: { game: Game; /** How many screenshots stand side by side. */ screens: number }) {
  const art = artwork[game.slug];
  if (!art) return <PlaceholderScene look={game.look} />;
  if (!art.clip) {
    return (
      <div className="film-shots">
        {art.screenshots.slice(0, screens).map(({ image, alt }) => (
          <Picture key={image.src} image={image} alt={alt} />
        ))}
      </div>
    );
  }
  return (
    <>
      <video className="film-content film-clip" poster={art.clip.still.src} autoPlay muted loop playsInline aria-hidden="true">
        <source src={art.clip.video} type="video/mp4" />
      </video>
      {/* Takes the clip's place for people who turned motion off (globals.css). */}
      <Picture image={art.clip.still} alt="" className="film-content film-still" />
    </>
  );
}
