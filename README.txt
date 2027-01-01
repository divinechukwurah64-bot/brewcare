BREWCARE FINDER IMAGE FIX

Based on the latest 29-machine photo ZIP you said is in production.

Fixes: the previous ZIP imported MACHINE_IMAGE_FALLBACKS from lib/data.js, but that export did not exist. This can cause a Next.js build failure. The Finder now imports the existing PHOTOS fallback instead. It also removes referrerPolicy=no-referrer, which can cause some image hosts to reject hotlinked images. If a model photo fails, it tries the existing generic coffee-machine photo once rather than silently hiding the image.

The 29 model image URLs are retained unchanged. They are still remote URLs, not bundled local files. This patch does not claim that all 29 remote hosts have been independently verified.

Extract into the project root. Review git diff and test /finder before pushing.
