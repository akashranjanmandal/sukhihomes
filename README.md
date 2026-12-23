# Sukhi Homes website

Static site, no runtime dependencies. 18 pages: home, two service hubs, eight service pages, five guides, a guides index and photo credits. `node build.mjs` writes `dist/`; `node test.mjs` checks it.

| Change | Where |
| --- | --- |
| Phone, WhatsApp, address, domain, form URL, hours, headline numbers | `site.config.mjs` |
| DPR page: survey types, steps, deliverables, FAQ, and the client list on the home page | `content/dpr.mjs` |
| Home construction page: services, stages, quality checks, FAQ | `content/copy.mjs` |
| Service pages and guides | `content/pages/*.md`. To add one, copy a file, change its header and text, and build: menus, footer, sitemap and search data update themselves |
| Date shown on guides | `updated` in `site.config.mjs` |
| Completed projects | `content/projects.mjs` (the section appears once one is added) |
| Calculator rates | `src/boq.js` |
| Layout and styles | `src/template.mjs`, `src/styles.css` |

## Admin demo

`/admin` (`src/admin.html`) is a demo CRM with made-up Justdial and website leads. It has no login and no database: changes stay in the browser and reset each day. Do not put real leads in it. Real use needs a login, a database and a Justdial connection.

## Photos

`./add-photo.sh photo.jpg name` resizes a photo into `assets/img` and prints the width and height to use. Give it originals at least 1600 px wide.

Current photos are illustrative, not Sukhi Homes projects. Some are CC BY and must stay credited: sources and licences are in `content/credits.mjs`, which builds `photo-credits.html`.

## Before going live

Fill in every `null` in `site.config.mjs`, confirm the calculator rates and the promises in `content/copy.mjs` and `content/dpr.mjs`, and replace the photos with your own.

`dist/` is generated and not in the repository. Netlify builds it on every push to `main` (see `netlify.toml`), and the live site is https://sukhihomesweb.netlify.app.
