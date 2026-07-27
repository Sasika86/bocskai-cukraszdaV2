import fs from "fs";
import path from "path";

/**
 * Checks at build/render time whether a hero video has been placed in
 * /public/video/hero.mp4. This lets the Hero component stay video-ready
 * without breaking today, when only a still image (hero.png) is available.
 * Drop a real MP4 at that path and the homepage automatically switches from
 * the image to the autoplaying video — no code changes needed.
 */
export function hasHeroVideo(): boolean {
  try {
    return fs.existsSync(path.join(process.cwd(), "public", "video", "hero.mp4"));
  } catch {
    return false;
  }
}
