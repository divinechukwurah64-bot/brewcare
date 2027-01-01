BREWCARE FINDER: 29 MODEL PHOTO MAPPING UPDATE

Files included:
- lib/data.js
- app/finder/page.js

This update maps a distinct product-photo URL to every one of the 29 coffee-machine models currently listed in the Finder. It removes the previous five-brand fallback approach as the primary image source. Captions now identify the photo as a model reference and note that finish/regional variants may differ.

Important image-hosting note:
The images are currently referenced from their source hosts, not bundled locally. Some are manufacturer-hosted; others are retailer/product-catalogue image URLs. Remote hosts can change URLs, block hotlinking, or apply their own usage restrictions. Before treating this as a final commercial image library, obtain permission or replace retailer-hosted assets with manufacturer/Ventori-approved files and preferably store approved images in /public/images/machines/. The URLs were found through image search but have not been runtime-tested from your Vercel deployment.

Install from the BrewCare project root by extracting this ZIP into the root, then review git diff and test /finder before pushing.
