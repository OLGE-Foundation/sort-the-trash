import { defineConfig } from "vite";

// Builds the game into the WordPress plugin as one script and one stylesheet.
export default defineConfig({
  publicDir: false,
  build: {
    target: "es2020",
    cssTarget: ["chrome90", "safari14", "firefox90"],
    outDir: "wordpress/olge-sort-the-trash/assets",
    emptyOutDir: true,
    lib: {
      entry: "src/main.ts",
      name: "OlgeSortTheTrash",
      formats: ["iife"],
      fileName: () => "sort-the-trash.js",
      cssFileName: "sort-the-trash",
    },
  },
});
