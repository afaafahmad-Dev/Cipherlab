// Keeps letters only and makes them uppercase. Shared by the ciphers.
export function cleanText(text) {
  return text.replace(/[^a-zA-Z]/g, "").toUpperCase();
}
