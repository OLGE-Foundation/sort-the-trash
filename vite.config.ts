import { defineConfig } from "vite";

export default defineConfig({
  // GitHub Pages serves the site from /<repo-name>/, so the deploy
  // workflow builds with BASE_PATH=/sort-the-trash/. Locally and on
  // Vercel/Netlify the default "/" is correct.
  base: process.env.BASE_PATH ?? "/",
  build: {
    target: "es2022",
    sourcemap: true,
  },
});
