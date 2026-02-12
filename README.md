# Kriti Bapnad · Personal website

A multi-page personal site: Home (hero + “Things to See” cards), Work (Education, Work, Skills, Projects, Resume), Passions (Community, Public speaking, Foodie), and Find me (social links).

## Run locally

1. Open the project folder and double-click `index.html`, or  
2. Use a local server (recommended for correct paths):
   ```bash
   # Python
   python3 -m http.server 8000
   # or Node (npx serve)
   npx serve .
   ```
   Then open http://localhost:8000 (or the port shown).

## Project structure

- `index.html` — Home: hero, intro, “Things to See” card grid (5 cards)
- `work.html` — Accordions: Education, Work, Skills, Projects, Resume
- `passions.html` — Accordions: Community, Public speaking, Foodie
- `find-me.html` — Social links (replace URLs with your profiles)
- `styles/main.css` — Shared styles
- `script/main.js` — Mobile nav toggle, accordion behavior

## Deploy

- **GitHub Pages:** Push to your repo, then in repo **Settings → Pages** set source to the branch (e.g. `main`) and root, then save. Your site will be at `https://<username>.github.io/<repo>/`. Use relative links (e.g. `work.html`) so they work on GitHub Pages.
- **Netlify / Vercel:** Drag the project folder into the dashboard or connect the repo for automatic deploys.

## Customize

- Replace placeholder text and links in each HTML file.
- Add your images: use the `thing-card-image` div or an `<img>` inside it for “Things to See” cards; add a photo to the hero or about section if you like.
- Update Find me links in `find-me.html` with your real LinkedIn, Instagram, GitHub, email, etc.
- Add your resume content or PDF link in the Resume accordion on `work.html`.
