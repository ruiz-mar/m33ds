# M33 Design Studio

The general portfolio and M33 Tactical share one static website. Each mode has its own services, biography and printable résumé.

## Preview locally

From the repository root, run `python -m http.server 8000 --bind 127.0.0.1` (or `py -m http.server 8000 --bind 127.0.0.1` on Windows). Open [Studio](http://127.0.0.1:8000/) or [Tactical](http://127.0.0.1:8000/tactical/). No build or package installation is required.

## Editing the site

| Path | Purpose |
| --- | --- |
| `index.html` | Studio entry page and navigation |
| `tactical/index.html` | Tactical entry page and navigation |
| `js/content.js` | Project placeholders, capabilities, résumé, education and mode settings |
| `js/site.js` | Shared rendering, portrait, contact links and interactions |
| `css/site.css` | Themes, responsive layout, hero images, animation and print styles |
| `assets/images/` | Portrait, material studies, camouflage and original résumé QR code |
| `assets/videos/` | Reserved for approved video assets |

Keep shared navigation changes consistent across both HTML files. Test both modes, links, mobile layout and print preview before publishing. Review contact details, placeholder copy and the QR destination before launch.

## Privacy and hosting

Keep confidential work and controlled information out of the repository. Mode switching and search indexing settings provide no access control. All site assets and JavaScript are accessible to visitors once published.

The repository root is ready for static hosting under a project path. Publishing and custom domain configuration are separate steps. Changes to the private Sites prototype require a separate update here.
