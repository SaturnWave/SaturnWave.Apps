import type { StaticImageData } from "next/image";
import museumPuzzleIcon from "@/assets/museum-puzzle/icon.png";
import museumPuzzleLevel from "@/assets/museum-puzzle/level.webp";
import museumPuzzleMuseum from "@/assets/museum-puzzle/museum.webp";
import museumPuzzleJigsaw from "@/assets/museum-puzzle/jigsaw.webp";
import museumPuzzleCollection from "@/assets/museum-puzzle/collection.webp";
import museumPuzzleMap from "@/assets/museum-puzzle/map.webp";
import pastelRowsIcon from "@/assets/pastel-rows/icon.png";
import pastelRowsClassic from "@/assets/pastel-rows/classic.webp";
import pastelRowsCombo from "@/assets/pastel-rows/combo.webp";
import pastelRowsAdventure from "@/assets/pastel-rows/adventure.webp";
import pastelRowsDaily from "@/assets/pastel-rows/daily.webp";
import pastelRowsLeague from "@/assets/pastel-rows/league.webp";

export type Screenshot = { image: StaticImageData; alt: string };

/** A short, silent recording of play, upright like the phone (9:16). */
export type Clip = {
  /** The address of an H.264 MP4 in public/, such as "/clips/pastel-rows.mp4". */
  video: string;
  /** One frame of it: shown while it loads, and to people who turned motion off. */
  still: StaticImageData;
};

export type Artwork = {
  icon: StaticImageData;
  /** Phone screenshots from the store listing, the most telling one first. */
  screenshots: readonly Screenshot[];
  /** Plays in place of the first screenshots once there is a recording. */
  clip?: Clip;
};

/** Each game's pictures by its slug. A game without an entry is shown with a drawing (PlaceholderScene). */
export const artwork: Partial<Record<string, Artwork>> = {
  "museum-puzzle": {
    icon: museumPuzzleIcon,
    screenshots: [
      { image: museumPuzzleLevel, alt: "A match-3 level: a brush clears a whole row of tiles" },
      { image: museumPuzzleMuseum, alt: "The museum, with a Seurat painting being restored on the wall" },
      { image: museumPuzzleJigsaw, alt: "Dragging a jigsaw piece into a half-finished painting" },
      { image: museumPuzzleCollection, alt: "The collection: five Post-Impressionist paintings in a room" },
      { image: museumPuzzleMap, alt: "The world map, with pins where the paintings were made" },
    ],
  },
  "pastel-rows": {
    icon: pastelRowsIcon,
    screenshots: [
      { image: pastelRowsClassic, alt: "A Classic game on the 8 by 8 board, with three pieces to place" },
      { image: pastelRowsCombo, alt: "Two rows clearing at once for a double combo" },
      { image: pastelRowsAdventure, alt: "The Adventure map at level 70" },
      { image: pastelRowsDaily, alt: "The Daily puzzle and the weekend tournament" },
      { image: pastelRowsLeague, alt: "The weekly League table, with bots marked" },
    ],
  },
};
