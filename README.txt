BREWCARE FINDER IMAGE FALLBACK PATCH

This patch uses the existing 29 model-specific photo URLs first. If a model-specific host fails, the Finder now tries a real product-range photo for that brand, then the existing generic machine photo. It no longer jumps straight to the same generic photo for every failed model URL.

Brand fallback photos are explicitly labelled representative. They are not claimed to be the exact selected model. The patch includes app/finder/page.js, app/finder/finder.css, and lib/data.js.

Extract at the project root. This runtime cannot access external image hosts, so the remote image URLs cannot be live-validated here. For guaranteed local image delivery, approved image files must be downloaded from manufacturer/Ventori sources and placed in public/images/machines/.
