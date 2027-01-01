BREWCARE FINDER UPDATE

This is a targeted patch for the Coffee Machine Finder only.

Files included:
- app/finder/page.js
- app/finder/finder.css
- lib/data.js

What changed:
- Removes the code-generated Art placeholder from the Finder.
- Shows a real machine photograph or a brand-level reference photograph for listed models.
- Uses a higher-resolution Sage Barista Express image and clear brand reference images for models without a verified model-specific photo.
- Adds a BrewCare machine-directory profile so customers can see that their exact model is recognised even when product compatibility is still being checked.
- Keeps verified product recommendations separate from unverified models. No unverified products are shown as compatible.
- Adds a Browse all care products link and keeps the Ask us about this machine contact route.
- Improves image sizing and responsive presentation.

Important image note:
Some photos are brand/family reference images rather than exact model photographs. The caption says so. The Breville image is illustrative because an exact usable model image was not available in the supplied source files. Replace these with approved manufacturer/supplier image assets when available.

Apply by replacing the three matching files in the full BrewCare project. This ZIP is a patch, not the complete Next.js project. The supplied ZIP did not include package.json or the rest of the application, so a full production build could not be run. The changed JavaScript/JSX files passed a syntax transpilation check.
