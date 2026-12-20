# ELVÉRA

**Jewellery, with a point of view.**

ELVÉRA is a responsive jewellery storefront concept built with HTML, CSS and vanilla JavaScript. It combines an editorial brand experience with a browsable catalogue and a personalised jewellery selector.

## Features

- **Featured carousel** — five hero images, 6-second autoplay, previous/next controls, pause, progress indicator, keyboard navigation and touch swipes.
- **Collection highlights** — an additional slideshow for browsing rings, necklaces and earrings.
- **Product catalogue** — category filters, sorting by price or name, live search and product detail previews.
- **Shopping interactions** — wishlist hearts and a demo shopping bag saved in browser storage.
- **Personal Jewellery Edit** — recommendations based on occasion, style and budget.
- **Editorial sections** — interactive philosophy tabs, an Atelier gallery and journal stories.
- **Responsive design** — layouts adapt to smaller screens and respect reduced-motion preferences.

## Run locally

No package installation or build step is required.

1. Open the project folder in VS Code.
2. Open `index.html` with the **Live Server** extension.

Alternatively, if Python is installed, run this command from the project folder.

```bash
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

## Project structure

```text
elvera-jewellery/
├── index.html         Page structure and content
├── styles.css         Base layout and component styles
├── theme.css          Colour palette
├── showcase.css       Carousel and gallery styling
├── showcase.js        Carousel controls and autoplay
├── curator.css        Jewellery selector styling
├── curator.js         Recommendation logic
├── philosophy.css     Philosophy and journal styling
├── philosophy.js      Philosophy tabs
├── journal.js         Journal story selection
├── script.js          Catalogue, search, wishlist and bag
└── assets/            Local jewellery images and favicon
```

## Deploy

### Vercel

1. Upload the project to a GitHub repository.
2. In the [Vercel dashboard](https://vercel.com/dashboard), select **Add New → Project** and import the repository.
3. Choose **Other** as the framework preset.
4. Leave the build command empty and serve the project root as the output directory.
5. Select **Deploy**.

See the [Vercel build settings guide](https://vercel.com/docs/builds/configure-a-build).

### GitHub Pages

1. Upload the project files to a GitHub repository.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the branch containing `index.html` and `/(root)`, then save.
5. Use **Visit site** when publishing completes.

See the [GitHub Pages guide](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site).

## Customise

- Edit the product list and descriptions in `script.js`.
- Adjust recommendation preferences in `curator.js`.
- Change colours using the variables in `theme.css`.
- Replace local photos in `assets/` or update image URLs in the catalogue and page content.

## Demo scope

ELVÉRA is a fictional brand. Product names, descriptions and INR prices are illustrative. The bag and wishlist are stored locally in the browser. Newsletter signup is a front-end demonstration and does not subscribe users to a mailing service.

There is no payment processing, checkout backend, inventory management or account system. Some photographs and Google Fonts load online. Confirm image rights before public or commercial use.
