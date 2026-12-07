# Homepage wireframe – structure

Personal portfolio of Samuel Žárský – developer, musician and photographer. Built with Bootstrap 5.3, custom CSS and vanilla JavaScript. Dark theme with a dark-red accent (light theme available), content in Czech with a CZ / EN language switch. The wireframe (`Portfolio – mobilní wireframe homepage.pdf`, source `wireframe-mobil.html`) shows the homepage on a smartphone (390 px) and the open mobile menu.

## Elements (numbers match the markers in the wireframe)

1. **Header / navbar** – styled text logo "Samuel Žárský." on the left, CZ / EN language switch, dark / light theme switch and a hamburger button that opens the menu. Sticky, semi-transparent with a blurred background.
2. **Carousel** – directly under the logo and menu. Rotating selection of photos from my gallery, shown whole (not cropped) in a rounded box. Over each photo a small caption with its title and category, prev / next arrows and indicators. Tapping a photo opens a modal with details (place, date, camera settings). Below it a button to the full gallery.
3. **Intro** – square portrait photo, heading "Ahoj, jsem Samuel. Vyvíjím VR aplikace." and two sentences about me. Two call-to-action buttons in different styles: solid "Moje projekty" and outline "GitHub" with an icon.
4. **Navigation cards** – wide card Projekty (Viademy, GitHub, school projects) and two smaller cards side by side: Hudba (piano, harp, guitar) and Foto (with a photo as background). Each card links to its page.
5. **Music highlight** – slightly lighter band with my latest harp cover as a YouTube embed in a responsive 16:9 box, a short text, an outline button to the Music page and an Instagram link.
6. **Contact call-to-action** – highlighted box with an accent border, a short invitation and an accent button "Napište mi" leading to the contact form.
7. **Footer** – darkest background, logo, copyright and icon links to GitHub, YouTube, Instagram and e-mail.
8. **Mobile menu (offcanvas)** – slides in from the right over the dimmed page. Logo and close button, six items with icons (active page highlighted), language switch, theme switch and social icons at the bottom. All touch targets at least 44 px.

## Pages (menu items)

| Page | Content and components |
|---|---|
| Domů / Home | carousel, buttons, navigation cards, YouTube embed, photo detail modal |
| O mně / About | breadcrumb, portrait, bio, skills, timeline |
| Projekty / Projects | breadcrumb, tabs (Work / Open source / School), project detail modal |
| Fotografie / Photography | breadcrumb, category filter, masonry gallery with photo detail modal |
| Hudba / Music | breadcrumb, tabs (Piano / Harp / Guitar), YouTube embeds, DataTable repertoire (50+ pieces) |
| Kontakt / Contact | breadcrumb, form with 10+ fields, input groups, floating labels, Save button |

## Responsive behaviour

| Width | Layout |
|---|---|
| < 768 px (phone) | one column, hamburger + offcanvas menu, stacked sections (shown in the wireframe) |
| 768–991 px (tablet) | two-column cards and music section, hamburger menu |
| ≥ 992 px (desktop) | full navbar with icons, 12-column grid, portrait next to the intro text |
