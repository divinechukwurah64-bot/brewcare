BREWCARE FINDER IMAGE SOURCE UPDATE

This patch updates several model image URLs to direct image assets returned by image search for the named model. It retains the existing 29-model catalogue and fallback sequence.

Important verification status:
- The current runtime has no DNS/network access, so remote image bytes and HTTP content-types could not be downloaded or checked here.
- The replacement URLs are direct image-file URLs, not product-page URLs, based on the image-search results. They still need a live browser check after deployment.
- Image discovery through Pinterest or search does not grant commercial reuse rights. Confirm permission/licensing with the original publisher before using any retailer/third-party image in production.
- Brand/generic fallbacks are explicitly described as representative, not exact model photographs.

Files: app/finder/page.js, app/finder/finder.css, lib/data.js.
Extract at the project root.
