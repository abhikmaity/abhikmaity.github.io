# Abhik Maity — Developer Portfolio

A lightweight, responsive static portfolio built with HTML, CSS and vanilla JavaScript.

## Run locally
Open `index.html` in a browser. For the most reliable local testing, use any simple static server (for example, Python's built-in server):

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Add your photograph
Your supplied portrait is included as `abhik-photo.webp` and is already used in the hero section.

## GitHub projects
The Work section fetches public repositories from the GitHub REST API for `abhikmaity`. It sorts by last update, shows language, description, fork status and date, caches successful results in local storage for six hours, and falls back to cached data if GitHub is unavailable. No token is used.

## Currently Building
To publish a project in this section:

1. Create a **public** repository under `abhikmaity`.
2. Add the repository topic `currently-building` in the repository's About/settings area.
3. Add a README using this simple format:

```md
# Project Name
A short one-line description of what it does.
Status: Building the first version
```

The site searches for the topic and reads the repository README. If it cannot find a matching repository or README, it keeps the designed empty state. Keep only one repository tagged `currently-building` if you want a single featured item.

## Deploy
This is a static site and can be hosted on GitHub Pages, Netlify, Cloudflare Pages or any static host. No backend or build step is required.

## Notes
- Theme choice persists in local storage; otherwise the visitor's system preference is used.
- Reduced-motion preferences are respected.
- Contact uses a `mailto:` link.
- All project content is fetched from public GitHub data; no fake projects are included.
