BrewCare Finder self-contained image patch

This patch replaces all 29 remote machine image URLs with embedded SVG data URIs generated in lib/data.js. It removes dependence on third-party image hosts and removes the shared brand-photo fallback that caused different models to show the same image.

Important: these are illustrative machine drawings labelled with the correct brand/model, not exact manufacturer product photographs. They are deliberately labelled as illustrations in the UI so visitors are not misled.

Files: app/finder/page.js, lib/data.js, README.txt. Extract at the project root.
