# Mercado's Kitchen (recipe box)

A shared recipe box: paste a link to a recipe page and it joins the box for
everyone who opens the site. Made from the Misley Family Recipe Box code.

- Site: https://mercadoskitchen.netlify.app (Netlify project `mercadoskitchen`)
- Recipes live in this site's own Netlify Blobs store, `mercado-recipes`, so
  they are separate from the Misley and Morgan boxes.
- Installable as an app: `manifest.webmanifest`, icons in `icons/`, and a small
  service worker (`sw.js`) that keeps the page and photo, never the recipe data.

## Deploy

```
npm install
npx netlify-cli deploy --build --prod --site mercadoskitchen
```

## What changed from the Misley box

- Name, wording and colours (forest green, sky blue, sunset gold) to match the header photo.
- Header photo at `img/header-photo.jpg` (square crop, 840 px).
- Functions call `connectLambda(event)` so Blobs works on every deploy type
  (this is what the old MissingBlobsEnvironmentError was about), and the shared
  helper moved to `netlify/lib/store.js` so it isn't deployed as its own function.
