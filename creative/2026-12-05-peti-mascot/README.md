# Peti mascot — toy poodle (פודל ננסי)

## Brief
- **Subject:** a toy poodle puppy, the mascot of Peti (a pet-services app/site, Hebrew, RTL).
- **Identity (from the owner's Gemini clip):** warm apricot/red-brown curly coat, big dark
  glossy eyes, small dark nose, happy open mouth with pink tongue, long curly ears,
  red collar with a small gold bell.
- **Use:** web site — hero, empty states ("no results"), success screens, small avatar.
  Needs a clean plain background so it can be cut out to a transparent PNG.
- **Style:** soft, friendly 3D animated-film look (as in the clip), full body, sitting, facing camera.
- **Light:** soft even studio light. **Camera:** eye level, centered, whole figure in frame.
- **Must not appear:** lettering, logos, watermarks, props, a second animal, grass or flowers.
- **No named studio/artist styles** in prompts.

## Reference
- `reference/gemini-frame-*.png` — frames from the owner's Gemini clip (10 s, 1280x720).
- `reference/ref-front.jpg` — the front frame (0.5 s), sent to the image model as reference.
- `sheets/reference-board.png` — the frames on one board.

## Rounds
1. Wide (pending approval): 4 directions as edits of `ref-front.jpg`, `fal-ai/nano-banana-2/edit`, 1K, 1:1.

### Round 1 — wide (approved "מאשר", option א, ceiling $0.40) — done
Model `fal-ai/nano-banana-2/edit`, 1K, 1:1, png; input image `reference/ref-front.jpg`.
Shared prompt: "Keep this exact toy poodle puppy character: same apricot red-brown curly coat, big dark
glossy eyes, small dark nose, happy open mouth with pink tongue, long curly ears, red collar with a small
gold bell. Remove all grass, flowers and scenery: plain seamless light grey studio background. Whole body
in frame, centered, soft even studio lighting. No text, no logos, no props, no other animals." plus:
- A `tests/A-3d-sitting`: "Soft 3D animated-film render. Sitting, facing the camera, eye level."
- B `tests/B-3d-standing`: "Soft 3D animated-film render. Standing on all four paws in a three-quarter view, tail up, looking at the camera."
- C `tests/C-2d-sticker`: "Restyle as a flat 2D sticker illustration with clean outlines and simple cel shading and a thin white sticker border. Sitting, facing the camera."
- D `tests/D-chibi-icon`: "Restyle as a simplified, rounder mascot with a bigger head, smaller body and smooth simplified curls, soft 3D, suitable for an app icon. Sitting, facing the camera."
Board: `sheets/round1-wide.png`. Spent about $0.32 of $0.40 (see `../ledger.csv`).
Checked at full size: identity kept in all four (coat, eyes, collar, bell); no text or stray marks; clean backgrounds.

## Motion
Master: style A (`tests/A-3d-sitting/images.0.png`), widened to 16:9 with its own edge colour → `reference/master-A-16x9.jpg`.

### Idle loop clip (approved "מאשר", option א, ceiling $0.36)
Model `fal-ai/veo3.1/lite/first-last-frame-to-video`, 4s, 720p, 16:9, no audio; first and last frame = `reference/master-A-16x9.jpg`.
Prompt: "The puppy sits in place, breathing gently, wagging its tail happily, blinking once and tilting its head slightly,
then returns to the exact starting pose. Locked-off static camera, no camera movement, no zoom. Plain studio background stays
unchanged. No text." Negative: "camera movement, zoom, text, extra animals, background change".
Result `tests/clip-idle-veo-1/video.mp4` (51 s to make, about $0.12). Board `sheets/clip-idle-veo-1-frames.png`:
identity holds, blink + head tilt + tail wag, returns to the start pose.
Cut-out: isnet left a grey fringe and a ghost round the moving tail; birefnet-general (edge pulled in 1 px) is clean.

### Idle loop — transparent (free)
Frames: clip at 12 fps, cropped 640x640 round the dog, cut out one frame per process with rembg `birefnet-general`
(edge pulled in 1 px). A single process for all frames ran out of memory (14 GB) on the 2nd frame.
- `final/peti-idle-320.webp` — animated WebP with alpha, 320 px, 12 fps, 4 s loop, 650 KB. **Use this in the app** (Android, iOS Safari, browsers).
- `final/peti-idle.webp` — same at 400 px, 1.1 MB.
- `final/peti-idle.webm` — VP9 with alpha, 400 px (Chrome/Firefox only, not Safari/iOS).
- `final/frames-idle/` — the 48 cut-out PNG frames (source).
- `final/preview.html` — the loop on dark, light and orange.
Checked: `sheets/idle-cutout-board.png` (7 frames on dark and light: no grey fringe, tail kept), `sheets/idle-preview-check.png` (Chromium renders the alpha).
Not checked: playback on a real phone; how the loop feels in motion (owner's call).

## In the app (PWA)
- `src/assets/peti/peti-idle.webp` (300x362, 12 fps, 4 s loop, 650 KB; cropped to the dog across all frames) and
  `peti-still.webp` (first frame, shown when the system asks for reduced motion).
- `Mascot` takes a `peti` prop: the poodle replaces the drawn dog, keeping the tap-to-jump and hearts.
  Used on the splash, the load-error screen and onboarding step 0 (welcome). The user's own dog
  (home, coat/pattern picker) stays the drawn dog, because its coat colour is the user's choice.
- Artifact build inlines the images into the JS (`assetsInlineLimit`), since only the JS is shipped there.
- Checked: `npm run build` passes; the service worker precaches both images; welcome screen photographed
  at phone (light, dark) and tablet: `sheets/app/`. Not checked: a real phone; the artifact build.

### 60 fps (approved "מאשר, אל תפגע באיכות", Topaz Apollo, ceiling $0.45; used about $0.30)
1. Cut out all 96 frames of the 24 fps clip (birefnet-general, one frame per process).
2. `reference/idle-matte-24fps.mp4`: the alpha of those frames placed back on the full 1280x720 frame, lossless H.264.
3. `topaz/interpolate/video` (Apollo, target_fps 60) on the original clip → `tests/idle-60fps-rgb/video.mp4`
   and on the matte → `tests/idle-60fps-matte/video.mp4`. Both 238 frames (36 s and 25 s to make).
4. Crop 480x580 at (382,90) from both, matte luma → alpha (below 10 → 0, above 245 → 255).
5. Loop seam: last frame differed from the first by 3.9 (normal step 0.5–1); the last 12 frames are blended
   progressively into frame 1 → seam 0.45.
6. Animated AVIF, 360x435, 60 fps, libaom crf 18 with an alpha plane: `final/peti-idle-60fps.avif`, 577 KB.
   Animated WebP of the same frames was 4.3–7.1 MB, so it was not used.
Checked: in-between frames round the tail (`sheets/idle-60fps-tail-check.png`): no doubling or smear;
cut-out on dark and light (`sheets/idle-60fps-cutout-board.png`); AVIF next to the PNG source in Chromium
(`sheets/idle-60fps-avif-vs-source.png`): no visible loss, it animates, alpha kept; in the app the browser
picks the AVIF (`sheets/app/welcome-60fps-phone*.png`), no console errors.
The 238 frames (82 MB) are not committed: steps 4–6 remake them from the two Topaz clips.
Not checked: Safari / a real iPhone (AVIF animation needs iOS 16+; older gets the 12 fps WebP).

App: `Mascot` (peti) now serves `<picture>`: AVIF 60 fps, fallback WebP 12 fps, still WebP for reduced motion.
