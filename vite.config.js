import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" makes the built site work on GitHub Pages under any repo name.
// (We use HashRouter, so no server-side routing is needed.)
export default defineConfig({
  plugins: [react()],
  base: "./",
});
