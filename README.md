# Next Gear — Premium Attire

Static connect page (plain HTML, CSS and JavaScript). No build step, no dependencies.

## Structure
```
index.html        page markup (edit link URLs here)
css/style.css     all styles + animations
js/main.js        logo tilt + image fallback
assets/           logo.webp, logo.png (cut from the Instagram screenshot)
.nojekyll         tells GitHub Pages to serve files as-is
```

## Edit the links
Open `index.html` and search for `EDIT THE href`.
- WhatsApp Channel: replace `YOUR_CHANNEL_ID`
- Google Reviews: replace `YOUR_PLACE_ID`
- Instagram, Google Maps and Call are already set.

## Link preview image
In `<head>`, change `og:image` to the full URL of `assets/logo.png` after you deploy.

## Run locally
Open `index.html`, or run `python3 -m http.server` and visit http://localhost:8000
