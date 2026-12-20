# CipherLab: where to change what

## 1. Quick map

| I want to... | Open this file |
|---|---|
| Change team names | `src/data/team.js` |
| Set the GitHub link in the footer | `src/config.js` |
| Change a cipher's name, tagline or type on cards | `src/data/ciphers.js` |
| Change colours or fonts | `tailwind.config.js` (names: `deep`, `sea`, `foam`, `coral`...) |
| Change the landing page texts | `src/components/Hero.jsx`, `CipherGrid.jsx`, `QuickTest.jsx`, `Footer.jsx` |
| Add hero or cipher pictures | put PNG files in `public/images/` (names are in `README.md`) |
| Change how every cipher page looks | `src/components/cipher/` (see section 2) |
| Write or fix a cipher's logic | `src/ciphers/<id>.js` |

## 2. How the cipher page works

There is **one page for all ciphers**. Only the file in `src/ciphers/` changes.

```
src/pages/CipherPage.jsx            finds the cipher by id, shows the header and sidebar
src/components/cipher/
  Workspace.jsx                     holds the state: mode, text, key, result, player
  InputCard.jsx + KeyField.jsx      Encrypt/Decrypt, text, key inputs (built from keyFields), Run, output
  Stage.jsx                         the animation card (chooses the scene)
  GridScene.jsx                     animation for grid ciphers (Scytale, Route, Grille)
  MappingScene.jsx                  animation for letter-replacing ciphers (Pigpen, Keyword)
  PlayerBar.jsx                     play, pause, next, back, speed, slider
  StepTable.jsx                     the step trace table
  InfoTabs.jsx                      How it works / Code / Weakness
src/lib/runCipher.js                runs a cipher safely and turns crashes into messages
src/lib/useStepPlayer.js            the play / pause logic
```

Design changes for **all** ciphers go in these components. Cipher logic never touches them.

## 3. Add a cipher (3 steps)

1. Make sure the cipher exists in `src/data/ciphers.js` (id, name, tagline, type, accent colour).
2. Copy `src/ciphers/_TEMPLATE.js` to `src/ciphers/<id>.js`. The file name must be the id, for example `keyword.js`.
3. Fill it in, set `ready: true`, and run `npm run test:ciphers`.

Nothing else is needed. The sidebar, the page, the animation, the tabs and the Code tab appear by themselves. The Code tab shows the real source of the file.

## 4. What a cipher file must contain

```js
const myCipher = {
  ready: true,
  scene: "grid",            // "grid" or "mapping"
  sample: "HELLO",          // text filled in when the page opens
  keyFields: [ ... ],       // inputs for the key
  validateKey(key, text, mode) { return "message" or null; },
  encrypt(text, key) { return { output, steps, grid }; },
  decrypt(text, key) { return { output, steps, grid }; },
  explain: { how: [ ... ], weakness: [ ... ] },
  tests: [ { mode, text, key, expected } ],
};
export default myCipher;
```

**Key fields:** `{ name, label, type: "number", min, max, default }`, or `type: "text"`, or `type: "select"` with `options: [{ value, label }]`.
The key reaches your functions as an object, for example `key.rows`.

**Steps** (every step needs `text`, a short sentence in plain English):

- grid: `{ phase: "write" | "read", row, col, letter, text }` (row and col start at 1). Also return `grid: { rows, cols }`.
- mapping: `{ from, to, text }`. Optional: return `reference: { top, bottom }` to show two alphabets.

The best example is `src/ciphers/scytale.js`.

## 5. Your cipher: Route

Open `src/ciphers/route.js`. It has the key fields, the hints and the empty functions.
Write `encrypt` and `decrypt`, add 2 or 3 tests (work them out on paper first), set `ready: true`, and run `npm run test:ciphers`.
Also write the `explain` texts in your own words. Those are what you will say in the viva.

## 6. Message for your team

> Please send only ONE file named `<cipher>.js` (for example `keyword.js`) with plain JavaScript, no HTML.
> It must export an object with `keyFields`, `validateKey`, `encrypt`, `decrypt`, `explain` and `tests`.
> `encrypt` and `decrypt` must return `{ output, steps }`. Every step must have a short `text`.
> Look at `scytale.js` and `_TEMPLATE.js`. Run `npm run test:ciphers` before sending.
> Please also send the 3 or 4 examples you worked out on paper.

## 7. Temporary things to replace

- `src/ciphers/scytale.js` is a working demo. Replace its logic with the real Scytale member's code (keep the same shape).
- The Quick Test on the landing page uses `src/lib/quickDemo.js`. When the real Scytale code is in, make `QuickTest.jsx` call `scytale.encrypt` instead and delete `quickDemo.js`.

## 8. Before you submit

- [ ] Team names written in `src/data/team.js`
- [ ] `GITHUB_URL` set in `src/config.js`
- [ ] All 5 ciphers have `ready: true` and passing tests (`npm run test:ciphers`)
- [ ] Images added to `public/images/`
- [ ] `npm run build` works
- [ ] Live link added to `README.md`
- [ ] Everyone can explain their own cipher (viva)
