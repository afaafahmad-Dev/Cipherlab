// Finds every cipher file in this folder automatically.
// A file named  scytale.js  belongs to the cipher with id "scytale" (see src/data/ciphers.js).
// Files starting with "_" (like _TEMPLATE.js) and this file are ignored.

// (Vite needs the patterns written out directly in each call.)
const modules = import.meta.glob(["./*.js", "!./index.js", "!./_*.js"], { eager: true });
const sources = import.meta.glob(["./*.js", "!./index.js", "!./_*.js"], {
  eager: true,
  query: "?raw",
  import: "default",
});

// Returns the cipher logic and its source code text (shown in the Code tab).
export function getCipherLogic(id) {
  const key = `./${id}.js`;
  return {
    logic: modules[key]?.default ?? null,
    source: sources[key] ?? "",
  };
}

// A cipher is ready when its file exists and is not marked ready: false.
export function isReady(logic) {
  return Boolean(logic) && logic.ready !== false;
}
