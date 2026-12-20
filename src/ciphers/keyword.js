// KEYWORD CIPHER
//
// WHERE THIS FILE GOES
//   Put it here:  src/ciphers/keyword.js   (the name must stay "keyword.js")
//   Nothing else needs to change. The Keyword page, the animation, the step table
//   and the Code tab work by themselves, and the "soon" tag disappears.
//   If the page still says "Coming soon", stop the dev server (Ctrl + C)
//   and start it again with:  npm run dev
//
// HOW THE CIPHER WORKS
//   1. Take the keyword and remove repeated letters.   BALLOON -> BALON
//   2. Add the rest of the alphabet in normal order, skipping letters already used.
//        BALON + CDEFGHIJKMPQRSTUVWXYZ  =  BALONCDEFGHIJKMPQRSTUVWXYZ
//      This 26-letter row is the "keyword alphabet".
//   3. Put it under the normal alphabet. Every letter is replaced by the letter below it.
//        ABCDEFGHIJKLMNOPQRSTUVWXYZ
//        BALONCDEFGHIJKMPQRSTUVWXYZ
//
// DECRYPT
//   Find each letter in the keyword alphabet and replace it with the letter above it.
//
// Spaces and punctuation in the text are removed. Only A to Z are used.

import { cleanText } from "../lib/text.js";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

// Keyword first, then the whole alphabet. We keep a letter only the first time we see it.
function buildCipherAlphabet(keyword) {
  let result = "";
  for (const letter of cleanText(keyword) + ALPHABET) {
    if (!result.includes(letter)) {
      result += letter;
    }
  }
  return result;
}

const keyword = {
  ready: true,
  scene: "mapping",
  sample: "ATTACK AT DAWN",

  keyFields: [
    { name: "keyword", label: "Keyword", type: "text", default: "ZEBRA" },
  ],

  validateKey(key, text, mode) {
    const raw = String(key.keyword ?? "");
    const odd = raw.match(/[^a-zA-Z\s]/);
    if (odd) {
      return `The keyword can only have letters A to Z. "${odd[0]}" is not allowed.`;
    }
    if (cleanText(raw) === "") {
      return "Type a keyword with at least one letter.";
    }
    if (buildCipherAlphabet(raw) === ALPHABET) {
      return "This keyword leaves the alphabet unchanged, so nothing would be hidden. Try a different keyword.";
    }
    if (cleanText(text) === "") {
      return "Type some letters first. Only A to Z are used.";
    }
    return null;
  },

  // Normal alphabet on top, keyword alphabet below: replace each letter with the one below it.
  encrypt(text, key) {
    const cipherAlphabet = buildCipherAlphabet(key.keyword);
    const steps = cleanText(text)
      .split("")
      .map((letter) => {
        const position = ALPHABET.indexOf(letter);
        const to = cipherAlphabet[position];
        return {
          from: letter,
          to,
          text: `${letter} is letter ${position + 1} of the alphabet. Letter ${position + 1} of the keyword alphabet is ${to}, so ${letter} becomes ${to}.`,
        };
      });

    return {
      output: steps.map((s) => s.to).join(""),
      steps,
      reference: { top: ALPHABET, bottom: cipherAlphabet },
    };
  },

  // The other way round: find the letter in the keyword alphabet, take the one above it.
  // (The rows are swapped on screen, so the letter being replaced is always in the top row.)
  decrypt(text, key) {
    const cipherAlphabet = buildCipherAlphabet(key.keyword);
    const steps = cleanText(text)
      .split("")
      .map((letter) => {
        const position = cipherAlphabet.indexOf(letter);
        const to = ALPHABET[position];
        return {
          from: letter,
          to,
          text: `${letter} is letter ${position + 1} of the keyword alphabet. Letter ${position + 1} of the normal alphabet is ${to}, so ${letter} becomes ${to}.`,
        };
      });

    return {
      output: steps.map((s) => s.to).join(""),
      steps,
      reference: { top: cipherAlphabet, bottom: ALPHABET },
    };
  },

  explain: {
    how: [
      "The Keyword cipher is a substitution cipher: every letter is replaced by another letter, and a letter is always replaced by the same one.",
      "The key is a word. Write the keyword and remove repeated letters, for example BALLOON becomes BALON.",
      "Then add the rest of the alphabet in normal order, skipping the letters already used. This 26-letter row is the keyword alphabet.",
      "Put the keyword alphabet under the normal alphabet. Every letter is replaced by the letter below it.",
      "On this website the two rows are shown above each other, and the letter that is being replaced is highlighted.",
      "To decrypt, find each letter in the keyword alphabet and replace it with the letter above it.",
    ],
    weakness: [
      "A letter is always replaced by the same letter, so frequency analysis works. Counting the letters in the ciphertext and comparing them with English (E, T, A are common) reveals the substitution.",
      "The last part of the keyword alphabet is in normal alphabetical order. This pattern helps an attacker who has guessed a few letters.",
      "If the keyword is a common word, an attacker can try a list of words until the text makes sense.",
    ],
  },

  // Worked out by hand first. For ZEBRA the keyword alphabet is
  //   ABCDEFGHIJKLMNOPQRSTUVWXYZ
  //   ZEBRACDFGHIJKLMNOPQSTUVWXY
  tests: [
    { mode: "encrypt", text: "HELLO", key: { keyword: "ZEBRA" }, expected: "FAJJM" },
    { mode: "encrypt", text: "ABCXYZ", key: { keyword: "ZEBRA" }, expected: "ZEBWXY" },
    { mode: "encrypt", text: "ATTACK", key: { keyword: "KEYWORD" }, expected: "KQQKYF" },
    { mode: "encrypt", text: "HELLO", key: { keyword: "balloon" }, expected: "ENIIM" }, // repeated letters and lowercase
    { mode: "encrypt", text: "ATTACK", key: { keyword: "key word" }, expected: "KQQKYF" }, // spaces in the keyword are ignored
    { mode: "decrypt", text: "FAJJM", key: { keyword: "ZEBRA" }, expected: "HELLO" },
    { mode: "decrypt", text: "KQQKYF", key: { keyword: "KEYWORD" }, expected: "ATTACK" },
  ],
};

export default keyword;
