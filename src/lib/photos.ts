import type { ImageMetadata } from "astro";
import headshot from "@/assets/photos/melissa-robles-headshot.png";
import officeChair from "@/assets/photos/office-chair.jpg";
import officeRoom from "@/assets/photos/office-room.jpg";
import officeSofa from "@/assets/photos/office-sofa.jpg";

// Real photos only. MDX pages refer to these by key, so the files stay import-free.
// `shape` sets the frame: portrait is 4:5, landscape is 4:3.
type PhotoEntry = { src: ImageMetadata; alt: string; shape: "portrait" | "landscape" };

export const photos = {
  headshot: {
    src: headshot,
    alt: "Melissa Robles, smiling, in a mustard-yellow cardigan.",
    shape: "portrait",
  },
  officeChair: {
    src: officeChair,
    alt: "A cushioned armchair and ottoman beside a floor lamp and a window in the office.",
    shape: "portrait",
  },
  officeRoom: {
    src: officeRoom,
    alt: "The office: an armchair by the window, a green sofa under three landscape paintings, and a wooden coffee table.",
    shape: "landscape",
  },
  officeSofa: {
    src: officeSofa,
    alt: "A green sofa with round pillows between two lamps, under three soft landscape paintings.",
    shape: "landscape",
  },
} satisfies Record<string, PhotoEntry>;

export type PhotoKey = keyof typeof photos;
