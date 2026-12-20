# CipherLab

An educational website that shows how classical ciphers work, step by step.
Built for the Information Security course.

Live site: _add the link here after deploying_

## Run it on your computer

```bash
npm install
npm run dev
```

Then open the address shown in the terminal (usually http://localhost:5173).

Other commands:

```bash
npm run build      # makes the production version in the dist folder
npm run preview    # opens the built version locally
npm run test:demo  # checks the Quick Test demo logic
npm run test:ciphers  # checks every ready cipher against its tests
```

## What is in this version

- Landing page (navbar, hero, cipher cards, Quick Test, team, footer)
- One cipher page for all ciphers (input, animation, player, step trace, tabs). Ciphers whose code is not added yet show "Coming soon"
- GitHub Pages deploy setup

See **GUIDE.md** for where to change what and how to add a cipher.

Ciphers: Pigpen, Route, Keyword, Scytale, Grille.

## Things to fill in

1. **Team names**: edit `src/data/team.js`
2. **GitHub link**: set `GITHUB_URL` in `src/config.js`
3. **Images**: put these files (PNG with transparent background) in `public/images/`.
   Until they exist, the page shows simple placeholders.
   - `hero-rod.png`
   - `cipher-pigpen.png`, `cipher-route.png`, `cipher-keyword.png`, `cipher-scytale.png`, `cipher-grille.png`

## Project structure

```
src/
  data/ciphers.js      the list of ciphers (cards and pages are built from it)
  data/team.js         team members
  components/          Navbar, Hero, CipherCard, QuickTest, ...
  pages/               Landing and the cipher page stub
  ciphers/             one file per cipher (the logic)
  components/cipher/   the cipher page parts
  lib/quickDemo.js     temporary demo logic for the Quick Test
```

## Deploy on GitHub Pages

1. Push this project to a **public** GitHub repository (branch `main`).
2. On GitHub: **Settings -> Pages -> Source -> GitHub Actions**.
3. Every push to `main` builds and publishes the site automatically.

The site uses `HashRouter` and `base: "./"`, so it works under any repository name.
