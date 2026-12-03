import type { ImageMetadata } from "astro";
import headshot from "@/assets/photos/melissa-robles-headshot.png";

// Real photos only. MDX pages refer to these by key, so the files stay import-free.
// Each photo is used once on the site.
export const photos = {
  headshot: {
    src: headshot,
    alt: "Melissa Robles, smiling, in a mustard-yellow cardigan.",
  },
} satisfies Record<string, { src: ImageMetadata; alt: string }>;

export type PhotoKey = keyof typeof photos;
