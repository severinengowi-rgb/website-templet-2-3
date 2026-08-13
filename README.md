# NOVA Corporation — Premium Corporate Website Template

A complete multi-page HTML5/CSS3/Vanilla JavaScript corporate website template for a fictional Australian company.

## Open the website
Open `index.html` directly in a modern browser.

## Pages
- index.html
- about.html
- services.html
- products.html
- projects.html
- careers.html
- news.html
- contact.html

## Main customization
1. **Company name:** Search for `NOVA Corporation` and replace it.
2. **Logo:** Replace `images/logo/logo.png` with your own logo, keeping the filename, or update the image path.
3. **Colors:** Edit the CSS variables at the top of `css/style.css`.
4. **Images:** Replace local files inside `images/`. SVG placeholders are intentionally lightweight and easy to replace.
5. **Products/services/projects:** Edit the matching HTML page content.
6. **Statistics:** Edit `data-target` values in `index.html`.
7. **Contact details:** Edit `contact.html`.
8. **Social media/WhatsApp:** Search the footer and contact page for the placeholder links and replace them.
9. **Animation settings:** Edit durations in `css/style.css` and the counter/ripple settings in `js/script.js`.

## Theme
Dark/light mode is controlled only by the visitor's theme button and saved in `localStorage`, so the selected mode persists across every page.

## Notes
- The site uses local image assets and HTML `<img>` tags.
- Font Awesome and Google Fonts are loaded from their public CDNs for typography/icons.
- No React, Vue, Angular or Next.js is used.
- Forms are front-end demo forms and do not send data to a server.
- The map is represented through the contact/office content rather than a third-party map embed.
- All locations are fictional Australian locations.
- 2020 is used as the company establishment/reference year.


## Product filtering
The Products page now has working filters for All Products, Platforms, Monitoring and Operations.
To add a product category, use `data-filter-group="products"` and `data-category="your-category"` on the product card, then add a button with `data-filter="your-category"`.

## Persistent Light/Dark mode
The selected theme is stored in `localStorage` under `nova-theme`. It is loaded on every page, so the mode stays the same when moving between Home, About, Services, Products, Projects, Careers, News and Contact. It changes only when the visitor manually clicks the theme button.


## Theme persistence: sessionStorage

The Light/Dark mode is controlled manually and stored with `sessionStorage`.

- The theme stays unchanged when moving between pages in the same browser tab.
- It does not follow system preference.
- It does not change according to the page, time or device.
- Clicking the theme button is the only way to change it.
- A new browser tab/session starts with Light mode if no theme has been selected there.
- Every page includes a small early theme loader to prevent a Light/Dark flash during navigation.

Main JavaScript setting:

`const THEME_KEY = "nova-theme";`

Main file:

`js/script.js`
