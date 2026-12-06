# Peti — hub home screen and app redesign

Figma: https://www.figma.com/design/MPiK6ljDKzNvGT1UyY1ZjH (page "Hub · 3 directions", section "Hub — choose a direction").

## Brief (owner, 6 Dec 2026)
- After sign-up the app always opens on a hub: the dog character in the centre, bubbles around it for
  dog-related areas (health, weight tracking, nearby vet, …). Sketch: `reference/owner-sketch.jpg`.
- Today only the toy poodle exists; later the user picks a breed and sees that breed's character.
- The whole app looks too toy-like; it needs a different, more grown-up design.

## Bubbles (draft names)
| Bubble | Inside | App area today |
|---|---|---|
| היום של {שם} | meals, walks, pee/poo, streak | Journal |
| על המשקל | weight chart, growth stages, healthy range for the breed | Growth |
| תיק רפואי | vaccines, deworming, flea/tick, what's next | Health |
| בית הספר | tricks and training progress | Tricks |
| רופא בשכונה | nearby vets, 24/7 emergency, my vet in one tap | new (OpenStreetMap) |
| לאן יוצאים? | dog parks, beaches, dog-friendly cafés nearby | new (OpenStreetMap) |

## Stage 2 — three directions (free)
Built as real Figma layers: icon components (from `src/components/Icons.tsx`, plus a pin and a stethoscope
in the same stroke style), one `Bubble/{A,B,C}` component per direction with Title, Hint and Icon properties,
and a 390x844 hub screen per direction. The dog is the 60 fps loop's first frame (`../2026-12-05-peti-mascot/final/peti-still-480.png`).
- **A · Night Orbit** — near-black #0D1117, teal #5EE6D0 (the sketch's colour), glass bubbles, Heebo.
- **B · Linen** — warm linen #F3EEE6, deep green #1F3A33, white bubbles with a soft shadow, Frank Ruhl Libre titles + Heebo.
- **C · Soft Tints** — off-white, one pastel per area, Assistant bold.
Board: `sheets/hub-directions.png`. Fixed before showing: hints wrapped to 2–3 lines and "+0.1" flipped
in RTL → hints shortened to one line, bubbles 100 → 108 px.

## Decision (owner): light mode = C, dark mode = A
## Stage 3a — design system in Figma (page "Design system · Light C / Dark A")
- Variable collection **Peti**, modes **Light** (C) and **Dark** (A), 37 variables: bg, surface, surface-2, glass, ink, ink-2,
  hairline, accent, cta, cta-ink, glow, bubble-stroke, good/good-bg, warn/warn-bg, area/{day,weight,health,school,vet,out}/{tint,ink},
  space/4–32, radius/sm–lg. Dark keeps A's single teal for every area; light gives each area its own pastel and ink.
- One font for both modes: **Heebo**. Text styles: Display 32 Bold, Title 20 SemiBold, Headline 16 SemiBold, Body 15,
  Label 13 Medium, Caption 11, Button 15 SemiBold.
- Components bound to the variables: Bubble (Title, Hint, Icon), Button/Primary (Label, Show icon), Chip/Status, Row/Treatment, icons.
- Screens: Hub and Medical file (the pattern for every inner area page), each in Light and Dark: `sheets/design-system-screens.png`.

## Implementation in code (2026-12-06)

- Tokens in `src/styles.css` match the Figma collection: Light = C, Dark = A. Font Heebo. Removed the hard shadows, thick outlines and paw background.
- `src/screens/Hub.tsx` is the default screen (`#` with no hash). Six bubbles with live hints from the store, the Peti dog in the centre, and a "quick log" CTA.
- Routes (`src/lib/nav.ts`): today, journal, growth, health, tricks, vet, out. BottomNav was removed; inner pages get a `TopBar` with a back button to the hub.
- `src/screens/Vet.tsx` and `src/screens/Outings.tsx` use OpenStreetMap (Overpass): vet clinics within 8 km, and dog parks within 6 km plus parks within 1.5 km. Location is requested only on tap.
- The today page: the cartoon night scene was replaced with a quiet mood card.
