# Portfolio maintenance

This repository is the source for [Abhik Maity's portfolio](https://abhikmaity.github.io/).

## Main files

- `index.html` — page content, metadata, canonical URL and structured data.
- `assets/css/styles.css` — layout, themes, responsive styles and motion.
- `assets/js/script.js` — interactions, GitHub repository feed and copy-email control.
- `assets/images/abhik-photo.webp` — the portrait used on the homepage and social metadata.
- `favicon.svg` and `favicon.png` — the original site mark in browser-friendly formats.
- `sitemap.xml` — the public page and image discovery sitemap.
- `robots.txt` — crawler access and sitemap location.
- `manifest.webmanifest` — browser-facing site metadata.
- `404.html` — branded not-found page.

## Updating the Currently Building section

The homepage reads public GitHub repository metadata. To feature a project:

1. Create or select a public repository under the `abhikmaity` account.
2. Add the GitHub topic `currently-building`.
3. Add a README with a project heading, a short description, and a line beginning with `Status:`.
4. Keep only the intended active project tagged with this topic if you want one featured item.

The section uses GitHub's public API, so it can be affected by network availability and unauthenticated API rate limits.

## Search visibility

- Keep the page title and meta description accurate and human-readable.
- Keep the canonical URL pointed at `https://abhikmaity.github.io/`.
- Update `sitemap.xml` when a new indexable page or important image is added.
- Keep `robots.txt` available at the site root.
- Validate structured data and sitemap XML after significant edits.
- Request recrawling in Google Search Console after publishing meaningful changes.

Search engines choose their own snippets and ranking. Metadata and structured data help describe the site but do not guarantee a particular result.

## Asset paths

Use root-relative URLs for deployed assets, for example `/assets/images/abhik-photo.webp`. If an asset is moved, update every reference in HTML, CSS, structured data, social metadata and the sitemap.
