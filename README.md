# The Local SEO Challenge — Website

A static website (plain HTML + assets) for **The Local SEO Challenge**, by New Wave Digital Marketing.
It is fully self-contained: no build step, no server, no database. Any static host will serve it — this
guide uses **GitHub + Vercel**.

This package was un-bundled from the old single-file GoHighLevel exports into clean, editable source:
every image and font is now a real file in `assets/`, referenced by normal relative paths.

---

## What's in here

```
.
├── index.html                     → home page          (/)
├── calculator.html                → SEO value calculator (/calculator)
├── accept-the-challenge.html      → generic challenge landing (/accept-the-challenge)
├── salon-growth-challenge.html    → salon niche landing (/salon-growth-challenge)
├── assets/                        → all images, fonts, JS, and the social share image
│   ├── newwaveLogo.png, salonOwner.png, mapsMock.png, og-image.png
│   ├── *.woff2                    → self-hosted brand fonts (Montserrat, Inter, Bebas Neue, Caveat)
│   └── asset-*.js / *.jsx         → React runtime + the page apps (see "How the pages are built")
├── favicon-32.png, favicon-192.png, apple-touch-icon.png
├── vercel.json                    → clean URLs, caching, redirects, security headers
├── robots.txt, sitemap.xml        → basic SEO
└── .gitignore
```

---

## Preview locally

Because the pages fetch JS/JSX files, opening `index.html` directly with `file://` will not work in all
browsers. Serve the folder over HTTP instead:

```bash
# any one of these, run from inside this folder:
npx serve .
# or
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

---

## Deploy: GitHub + Vercel

### 1. Put it on GitHub
```bash
cd path/to/this/folder
git init
git add .
git commit -m "Initial commit: Local SEO Challenge site"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/local-seo-challenge.git
git push -u origin main
```
(Create the empty repo first at github.com → New repository.)

### 2. Import into Vercel
1. Go to **vercel.com → Add New → Project**.
2. Import the GitHub repo you just pushed.
3. Framework preset: **Other** (it's static — no build command, no output directory needed).
4. Click **Deploy**. Done — you'll get a `*.vercel.app` URL in ~30 seconds.

`vercel.json` is picked up automatically, so `/calculator` (not `/calculator.html`) works, assets are
cached for a year, and old `.html` URLs redirect to the clean ones.

### 3. Custom domain (thelocalseochallenge.com)
In the Vercel project → **Settings → Domains** → add `thelocalseochallenge.com`. Vercel shows the exact
DNS records to set at your registrar (an A record and/or CNAME). SSL is automatic.

> After the domain is live, point it away from GoHighLevel at your DNS provider so it resolves to Vercel.

Every future `git push` to `main` auto-deploys.

---

## Editing guide (the bits you'll change most)

- **Main CTA link (Join The Challenge):** the home page apps use a constant near the top of
  `assets/asset-b57f5ff0.js`:
  ```js
  const CTA_HREF = "https://thelocalseochallenge.com/challenge-info";
  ```
  Every "Join" button on the home page points there. The other pages have the same URL inline on each
  button. Search the `assets/*.js` files for `challenge-info` to update them all.
- **Calculator:** `calculator.html` is a thin shell that embeds the live calculator app via an `<iframe>`
  pointing at `https://newwave-seo-calculator.shiny-resonance-f825.workers.dev/`. Change that `src` to move
  the calculator.
- **Intro video:** a Vimeo embed (`player.vimeo.com/video/997559047`) — search the `assets/*.js` files.
- **Analytics:** each page has a Google Analytics 4 placeholder in `<head>`. Replace both instances of
  `G-XXXXXXXXXX` with your real Measurement ID, or delete the block.
- **Page copy, headlines, section text:** these live in the React app files in `assets/` (e.g.
  `asset-b57f5ff0.js` = home, `asset-5797fbae.js` = salon sections). They read almost like plain HTML.
- **Meta / social preview:** per-page `<title>`, description and Open Graph tags are at the top of each
  `.html` file. The share image is `assets/og-image.png` (1200×630).

### Forms & GoHighLevel
The CTAs currently link out to your GoHighLevel funnel (`/challenge-info`). If you later want a form to
submit **from** this site instead, either keep linking to the GHL page, or add a GHL form embed / webhook
POST where you want the form to appear. Nothing here submits to GHL directly yet.

---

## How the pages are built (and a performance note)

These pages run **React in the browser** and transpile their JSX **on the fly** with Babel Standalone. That
means the browser downloads React + ReactDOM + Babel (~3 MB of the development build) and compiles the app
every time the page loads. It works perfectly, but it is the single biggest thing slowing the site down.

**It is already much lighter than the old GoHighLevel version** (assets are now cached real files instead of
base64 blobs unpacked by JavaScript), so this is fine to ship as-is.

**Optional next step for max speed:** migrate the app files into a small Vite + React project and let it
compile once at build time (swapping the in-browser Babel + dev React for a production build). That typically
cuts load to a fraction of the size. This is a larger job — happy to do it as a follow-up if you want it.
