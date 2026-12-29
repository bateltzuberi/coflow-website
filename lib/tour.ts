import type { Locale } from "./locale-path";

// The product videos, in one place: parts of them are filmed again now and then,
// and only this file changes when that happens.
//
// The files are NOT in the repo (1920x1200, about 22 MB each: smaller ones looked soft, bigger ones were slow to jump between chapters): they are in our Cloudflare R2
// bucket, cached for a year. A new version goes in a new dated folder.
export const VIDEO_BASE = "https://pub-575d64e5bf9e4e1fbfea3821a8ae0351.r2.dev/site/tour/2026-12-29c";

export type Clip = {
  src: string;
  /** The still shown until the video plays, and for good when motion is off. */
  poster: string;
  /** Seconds. The clip loops back to 0 here (a clip can be the start of a longer file). */
  end: number;
};

/** The tour on the home page. `at` is the second a chapter starts. */
export const TOUR: Record<Locale, Clip & { chapters: { name: string; at: number }[] }> = {
  he: {
    src: `${VIDEO_BASE}/tour-he.mp4`,
    poster: "/home/tour/poster-he.jpg",
    end: 137.67,
    chapters: [
      { name: "קופלו בונה פוסט", at: 0 },
      { name: "דפי נחיתה ואתרים", at: 53.8 },
      { name: "קורסים דיגיטליים", at: 92.67 },
      { name: "מועדון", at: 111.6 },
      { name: "לקוחות", at: 124.9 },
    ],
  },
  en: {
    src: `${VIDEO_BASE}/tour-en.mp4`,
    poster: "/home/tour/poster-en.jpg",
    end: 154.03,
    chapters: [
      { name: "Building a post", at: 0 },
      { name: "Pages and websites", at: 66.87 },
      { name: "Online courses", at: 109.67 },
      { name: "Memberships", at: 127.03 },
      { name: "Clients", at: 140.23 },
    ],
  },
};

/** Building a post, on "How it works". It is the first chapter of the tour. */
export const POST_CLIP: Record<Locale, Clip> = {
  he: { src: TOUR.he.src, poster: TOUR.he.poster, end: TOUR.he.chapters[1].at },
  en: { src: TOUR.en.src, poster: TOUR.en.poster, end: TOUR.en.chapters[1].at },
};
