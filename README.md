# Portfolio – Samuel Žárský

My personal portfolio, a semester project for the course 7REWB (Responsive Web Design) at the University of Ostrava.

**Live site:** https://stringslayyer.github.io/portfolio-bootstrap/

Built with HTML, Bootstrap 5.3, custom CSS and vanilla JavaScript. No build step and no server needed: open `index.html` directly in a browser (libraries such as Bootstrap and DataTables load from a CDN).

## Pages

| File | Content |
|---|---|
| `index.html` | Home: carousel, intro, navigation cards, latest harp cover, photo detail modal |
| `o-mne.html` | About: bio, skills, timeline |
| `projekty.html` | Projects: tabs Work / Open source / School, project detail modal |
| `fotografie.html` | Photography: category filter, masonry gallery, photo detail modal with EXIF data |
| `hudba.html` | Music: tabs Piano / Harp / Guitar, YouTube embeds, DataTable with my repertoire |
| `kontakt.html` | Contact: form with validation, summary modal after saving |

The site has a dark (default) and light theme and a CZ / EN language switch. Both choices are saved in `localStorage`.

## Structure

- `assets/css/style.css` – custom styles and theme colours
- `assets/js/` – `main.js` (theme, gallery, modals, form, DataTable), `i18n.js` (translations), data files for photos, projects and repertoire
- `assets/img/` – optimised WebP images
- `wireframe/homepage-wireframe-mobile.pdf` – mobile homepage wireframe with a description of its elements
