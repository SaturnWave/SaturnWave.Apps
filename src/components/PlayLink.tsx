import type { Game } from "@/content/games";

/** The button to a game's Google Play page; nothing for a game that is not public there. */
export function PlayLink({ game }: { game: Game }) {
  if (!game.storeUrl) return null;
  return (
    <a href={game.storeUrl} className="button" aria-label={`Get ${game.name.en} on Google Play`}>
      <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
        <path d="M3 1.500v13L14 8z" fill="currentColor" />
      </svg>
      Get it on Google Play
    </a>
  );
}
