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
