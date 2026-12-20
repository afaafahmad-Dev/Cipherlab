// Runs one cipher safely and always returns either { error } or { output, steps, ... }.
// The page never crashes if a cipher file has a bug; it shows a message instead.
export function runCipher(logic, mode, text, key) {
  try {
    if (text.trim() === "") {
      return { error: "Type some text first." };
    }

    if (mode === "encrypt" && /[^a-zA-Z\s]/.test(text)) {
      return { error: "Numbers and special characters are not allowed in plain text." };
    }

    const problem = logic.validateKey ? logic.validateKey(key, text, mode) : null;
    if (problem) {
      return { error: problem };
    }

    const run = mode === "encrypt" ? logic.encrypt : logic.decrypt;
    const result = run(text, key);

    if (!result || typeof result.output !== "string" || !Array.isArray(result.steps)) {
      return { error: "This cipher must return { output, steps }. Check the code in src/ciphers." };
    }
    return result;
  } catch (e) {
    return { error: `The cipher code stopped with an error: ${e.message}` };
  }
}
