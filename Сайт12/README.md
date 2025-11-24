Project structure and optimization notes

What's changed
- Centralized Firebase initialization into `scripts/firebase-init.js` (shared module).
- Added an image preloader helper and compact avatar preload behaviour in `script.js` to reduce avatar flicker on login.

Recommended structure (suggested)
- /scripts/           -> JS modules and helpers (e.g. `firebase-init.js`, `include.js`)
- /styles/            -> CSS files (split `styles.css` into smaller files if needed)
- /includes/          -> HTML fragments for header/footer to be injected client-side
- /assets/            -> images, videos, fonts
- index.html / pages  -> top-level pages referencing shared scripts/styles

Quick optimization steps applied
- Centralized Firebase init so pages share one module and avoid duplication.
- Preload avatar images before replacing placeholders to avoid broken/flicker.

Next recommendations (I can implement any or all):
- Split `styles.css` into `critical.css` (inlined) + `main.css` (deferred) for faster first paint.
- Move large media (videos) to a CDN or serve optimized web formats (webm) and use `loading="lazy"` or `preload` strategically.
- Introduce an `includes` system to keep header/footer in one file (reduce duplication).
- Optionally implement Firebase Storage for avatars and migrate existing dataURL avatars to Storage URLs.
- Add `sitemap.xml` and `robots.txt` for SEO.

How I can continue
- Implement the includes system and convert header/footer to fragments.
- Split and optimize CSS and inline critical CSS.
- Implement Storage upload + migration script for avatars.

Tell me which of the next recommendations you want me to implement first (provide number):
1) Create includes system (header/footer) and update pages to use it.
2) Split CSS into critical/main and inline critical styles.
3) Implement Storage-based avatars and migration script.
4) Add sitemap.xml and robots.txt and basic SEO improvements.
5) Other (describe).
