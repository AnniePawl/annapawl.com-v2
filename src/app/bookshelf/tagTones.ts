import type { PaletteColor } from "../../components/ui/colorTokens";

/**
 * One palette tone per tag. Drives the small square marker beside each tag
 * in the bookshelf rail (and anywhere else a tag needs a color, e.g. the
 * stats modal). Tags without an entry fall back to DEFAULT_TAG_TONE.
 */
export const TAG_TONES: Record<string, PaletteColor> = {
  // Genre
  "Literary Fiction": "emerald-bold",
  "Historical Fiction": "marigold-bold",
  "Science Fiction": "cherry-bold",
  Fantasy: "lilac-bold",
  Romance: "iris-bold",
  Nonfiction: "coral-bold",
  "Popular Science": "mint-bold",
  "Short Stories": "orange-bold",
  // Theme
  Dystopian: "lime-bold",
  Adventure: "teal-bold",
  Survival: "moss-bold",
  "LGBTQ+": "pink-bold",
  Religion: "cocoa-bold",
  // Personal
  Favorites: "red-bold",
  Audiobooks: "plum-bold",
  "Made Me Cry": "sky-bold",
  "Book Club": "clay-bold",
};

export const DEFAULT_TAG_TONE: PaletteColor = "taupe-soft";

export function tagTone(tag: string) {
  return `var(--${TAG_TONES[tag] ?? DEFAULT_TAG_TONE})`;
}
