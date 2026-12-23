# CipherLab

**See how classical ciphers actually work, one step at a time.**

CipherLab is an educational web app that turns classical ciphers into step-by-step animations. Type a message, set a key, press Run, and watch every letter move to its place. Built as a university Information Security course project.

[![Live demo](https://img.shields.io/badge/Live%20demo-open%20site-12A594?style=for-the-badge)](https://afaafahmad-dev.github.io/Cipherlab/)

**Website:** https://afaafahmad-dev.github.io/Cipherlab/

![React](https://img.shields.io/badge/React-18-0B2530?logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-5-0B2530?logo=vite&logoColor=FFC517)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4-0B2530?logo=tailwindcss&logoColor=38BDF8)
![GitHub Pages](https://img.shields.io/badge/Hosted%20on-GitHub%20Pages-0B2530?logo=github&logoColor=white)

---

## Features

- **Step-by-step animation** with play, pause, previous, next, speed control and a progress slider
- **Encrypt and decrypt** for every cipher
- **Step trace table** that lists every action and highlights the current one
- **Explanation tabs** on every cipher page: How it works, Code (the real source file) and Weakness
- **Clear input checks** that say what is wrong with a key or a message
- **Runs entirely in the browser.** No server, no account, no data leaves your device
- Responsive layout, keyboard friendly, and it respects the "reduce motion" setting

## Ciphers

| Cipher | Type | Key |
|---|---|---|
| **Pigpen** | Substitution | None. Each letter becomes a symbol drawn from the grid around it |
| **Route** | Transposition | Rows, columns and a route (spiral clockwise, spiral counter-clockwise, or zigzag) |
| **Keyword** | Substitution | A keyword that builds the cipher alphabet |
| **Scytale** | Transposition | Number of rows (turns around the rod) |
| **Grille** | Transposition | A grille card typed as text (`X` = hole, `.` = solid, `/` = next row) |

Only the letters A to Z are used in messages. Spaces and punctuation are removed.

## Getting started

### Requirements

- [Node.js](https://nodejs.org/) 18 or newer (20 or newer is recommended)
- npm (comes with Node.js)

### Run it locally

```bash
git clone https://github.com/afaafahmad-Dev/Cipherlab.git
cd Cipherlab
npm install
npm run dev
```

Open the address shown in the terminal, usually http://localhost:5173.

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server with live reload |
| `npm run build` | Creates the production build in `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run test:ciphers` | Runs the built-in tests of every ready cipher |
| `npm run test:demo` | Checks the logic used by the landing page Quick Test |

## Tech stack

- [React 18](https://react.dev/) with [React Router 6](https://reactrouter.com/) (`HashRouter`)
- [Vite 5](https://vitejs.dev/)
- [Tailwind CSS 3.4](https://tailwindcss.com/)
- Fonts through [Fontsource](https://fontsource.org/): Archivo Black, Inter, JetBrains Mono
- GitHub Actions and GitHub Pages for deployment

## Project structure

```
src/
├── ciphers/            One file per cipher: key fields, encrypt, decrypt, steps, tests
├── components/
│   └── cipher/         Parts of the cipher page: input, stage, player, step table, tabs
├── data/               ciphers.js (cipher list) and team.js (team members)
├── lib/                Helpers: cipher runner, step player, text cleaning
├── pages/              Landing, About and the cipher page
└── config.js           Site settings (GitHub link)
public/images/          Illustrations and team photos
scripts/                test-ciphers.js, the test runner for the cipher files
.github/workflows/      deploy.yml, the GitHub Pages deployment
```

## How a cipher page works

There is **one page for all ciphers**. Only the cipher file in `src/ciphers/` changes.

Each file exports an object with:

- `keyFields`: the inputs for the key (the page builds the form from this list)
- `validateKey`: returns a message if the key or text is wrong
- `encrypt` / `decrypt`: return `{ output, steps }`
- `explain`: the text for the How it works and Weakness tabs
- `tests`: examples checked by `npm run test:ciphers`

The animation comes from the steps. A `grid` scene shows ciphers that write into and read from a grid, and a `mapping` scene shows ciphers that replace letters.

### Add a cipher

1. Add an entry to `src/data/ciphers.js` (id, name, tagline, type, image).
2. Copy `src/ciphers/_TEMPLATE.js` to `src/ciphers/<id>.js` and fill it in.
3. Run `npm run test:ciphers`.

The sidebar, the page, the animation and the tabs appear automatically. See [GUIDE.md](GUIDE.md) for the step format and more details.

## Deployment

The site is published with GitHub Pages. Every push to `main` builds the project and deploys it through the workflow in `.github/workflows/deploy.yml`.

To publish your own copy:

1. Push the project to a public GitHub repository (branch `main`).
2. Go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Wait for the workflow in the **Actions** tab to finish. The site will be at `https://<username>.github.io/<repository>/`.

The project uses `HashRouter` and `base: "./"` in `vite.config.js`, so it works under any repository name with no extra setup. Page links look like `.../#/cipher/route`.

## Troubleshooting

| Problem | Fix |
|---|---|
| Windows PowerShell says running scripts is disabled when you use `npm` | Run `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned`, or use `npm.cmd` instead of `npm` |
| `npm install` stops with `ECONNRESET` | The network dropped. Run the command again, or move the project out of a synced folder such as OneDrive |
| A new cipher page still says "Coming soon" | Stop the dev server and start it again with `npm run dev` |
| The deployed site is a blank page | Check that **Settings → Pages → Source** is **GitHub Actions** and that the last workflow run in **Actions** has a green tick |

## Team

Information Security course project, built by five students. Each member took one cipher.

| Member | Cipher |
|---|---|
| Muhammad Faizan | Pigpen |
| Afaaf Ahmad | Route |
| Taha Ijaz | Keyword |
| Muneeb Ur Rehman | Scytale |
| Usman Farooq | Grille |

## Disclaimer

CipherLab is for learning. Classical ciphers are part of history and are **not secure**. Real systems use modern standards such as AES and RSA.