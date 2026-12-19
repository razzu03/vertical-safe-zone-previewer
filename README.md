# SafeFrame — Vertical Video Safe-Zone & Hook Previewer

A fast, 100% client-side web tool for video editors, motion designers, and content creators to inspect 9:16 vertical cuts against **Instagram Reels**, **TikTok**, and **YouTube Shorts** UI overlays, critique the first 3-second hook, and export transparent `1080×1920` PNG safe-zone guides for Premiere Pro, After Effects, DaVinci Resolve, or CapCut.

## Features

- **Multi-Platform Presets**: Switch between Instagram Reels, TikTok, YouTube Shorts, and a strict **Universal** safe zone for cross-posting.
- **Live Platform UI Mockups**: Toggle realistic engagement rails, top bars, and customizable `@handle` + caption text to check for text collisions.
- **3-Second Hook Loop**: Highlighted `0–3s` hook window on the timeline with one-click 3-second looping and `0.5x` slow-motion review.
- **1080×1920 Transparent PNG Export**: Generate and download crisp overlay guides directly from the browser to drop onto your NLE timeline.
- **Zero Uploads / Private by Default**: Videos and images stay strictly in your browser using local `ObjectURL`s.

## Safe-Zone Reference (`1080 × 1920`)

| Platform | Top | Bottom | Left | Right | Safe Area |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Instagram Reels** | 220px | 420px | 60px | 150px | `870 × 1280 px` |
| **TikTok** | 210px | 460px | 60px | 170px | `850 × 1250 px` |
| **YouTube Shorts** | 230px | 440px | 60px | 160px | `860 × 1250 px` |
| **Universal** | 230px | 460px | 60px | 170px | `850 × 1230 px` |

## Keyboard Shortcuts

| Key | Action |
| :---: | :--- |
| `Space` | Play / Pause video |
| `R` | Jump to `00:00.0` |
| `G` | Toggle safe-zone guides |
| `U` | Toggle platform UI mockup |

## Run Locally

Because the project uses native ES Modules (`<script type="module">`), serve it with any static HTTP server:

```bash
# Option 1: Node.js
npx serve .

# Option 2: Python 3
python3 -m http.server 8080
```

Then open `http://localhost:3000` (or `http://localhost:8080`) in your browser.

## Deploy to GitHub Pages

1. Push this repository to GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, and click **Save**.

## License

Released under the [MIT License](LICENSE).
