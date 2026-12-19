# Visual QA report

## Scope

Audited the seven supplied desktop routes against the Google Stitch HTML exports and checked the supplied mobile references for responsive rules. The Stitch archive remains unchanged.

## Before / after

- Before: the relocated Home entry point rendered the hero and all doctor portraits as broken-image placeholders because its `images/...` references no longer matched the new root location. [Before screenshot](qa/screenshots/before-home-full.png)
- After: all Home imagery resolves to the supplied local PNGs with the original cropping and object-position rules intact. The post-fix full-page desktop capture was re-taken in the browser after reload. [After screenshot](qa/screenshots/after-home-full.png)

## Section findings

- Header/navigation: matches the Stitch structure, emerald active state, pill CTA, sticky behavior, and desktop breakpoint.
- Hero: matches the supplied hero image, overlay, rounded container, typography, CTA sizing, and responsive stacking rules.
- Doctor directory: matches the three-column desktop grid, 2-column tablet/1-column mobile CSS behavior, card dimensions, portrait crop, ratings, and controls.
- Feature, metrics, testimonials, contact, and footer: matches the supplied section order, surface colors, spacing tokens, borders, radii, and footer columns.
- Typography: retains Alata, Instrument Sans, Red Hat Mono, and the Stitch text tokens from the export.

## Automated checks

- All seven routes loaded successfully.
- All 22 rendered route images completed with non-zero natural dimensions.
- No legacy `../...` route links remain in the runnable site.
- No horizontal overflow at the audited desktop viewport.
- Home accessibility smoke check: 0 missing image alt values, 0 empty hrefs, 1 H1, all header/main/footer landmarks present, and 0 unlabeled form controls.
- Functional smoke checks passed for specialty filtering, doctor search, slot selection, and local callback-form success state.
- `npm run build` passed and copied the seven HTML routes plus assets into `dist/`.
- Mobile header controls are present on all seven routes; the menu script toggles `aria-expanded`, the drawer, menu/close icon, and closes on Escape or link selection.

## Remaining differences / limitations

The provided Stitch HTML references use CDN-loaded Tailwind and Google Fonts; exact rendering still depends on those resources being available at capture time. No design deviation was introduced to compensate. The original export content uses the DocuVerse demo copy and contact details; those remain unchanged and should be verified by the Health Trust content owner before production.
