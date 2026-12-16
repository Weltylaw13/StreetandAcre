# Street & Acre — Website

Source files for **www.streetandacre.com**, hosted on GitHub Pages.

## Folder contents

| Path | What it is |
|------|------------|
| `index.html` | The whole site (single page: Approach, Services, Experience, Markets, About, Contact) |
| `css/styles.css` | All styling — brand colors are defined at the top |
| `js/main.js` | Mobile menu and automatic copyright year |
| `fonts/` | Self-hosted Cormorant Garamond and Jost fonts (SIL Open Font License — license files included) |
| `images/row-and-acre-vineyard.jpg` | Vineyard photo (not currently used) |
| `images/favicon.svg` | S/A browser-tab icon |
| `images/og-image.jpg` | Preview image shown when the link is shared (texts, LinkedIn, etc.) |
| `CNAME` | Tells GitHub Pages this site answers to `www.streetandacre.com` |
| `.nojekyll` | Tells GitHub Pages to serve the files as-is |

## Design

Based on logo **Concept 3 — Clean Contemporary**: widely spaced serif capitals, rust ampersand, S/A monogram with a rust diagonal. The S/A monogram is the primary logo (header, hero, About, footer); resize it by setting `font-size` on `.monogram`.

## Brand palette

| Name | Hex |
|------|-----|
| Rust | `#B35C3B` |
| Slate | `#5D6B74` |
| Ivory | `#F4EFE6` |
| Charcoal | `#2F3438` |

## Before launch — placeholders to fill in (all in `index.html`)

- **Email** — `info@streetandacre.com` appears in the Contact section (twice); set up that inbox or change the address
- **Street address** — commented-out spot in the Contact section (phone 707-806-7988 is live)

## Updating

Edit files and push to `main` (or use **Add file → Upload files** on GitHub). Pages redeploys automatically within a minute or two.
