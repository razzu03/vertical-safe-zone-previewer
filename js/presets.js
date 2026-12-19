/**
 * Safe-zone margin specifications based on a standard 1080 × 1920 (9:16) canvas.
 * Values represent pixels occupied by platform UI elements (top bars, right action rails,
 * and bottom captions/audio controls).
 */
export const CANVAS_WIDTH = 1080;
export const CANVAS_HEIGHT = 1920;

export const PLATFORM_PRESETS = {
  reels: {
    id: "reels",
    name: "Instagram Reels",
    top: 220,
    bottom: 420,
    left: 60,
    right: 150,
    notes: "Clears top camera bar, right action rail, and 2-line caption + audio bar."
  },
  tiktok: {
    id: "tiktok",
    name: "TikTok",
    top: 210,
    bottom: 460,
    left: 60,
    right: 170,
    notes: "Clears Following/For You tabs, right engagement rail, and bottom description."
  },
  shorts: {
    id: "shorts",
    name: "YouTube Shorts",
    top: 230,
    bottom: 440,
    left: 60,
    right: 160,
    notes: "Clears top search/menu icons, right thumbs/remix rail, and subscribe bar."
  },
  universal: {
    id: "universal",
    name: "Universal (All Platforms)",
    top: 230,
    bottom: 460,
    left: 60,
    right: 170,
    notes: "Strict intersection of Reels, TikTok, and Shorts for cross-posting."
  }
};
