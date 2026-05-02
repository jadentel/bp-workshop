import { defineConfig } from "vite";
//Read about headers at https://browserpod.io/docs/guides/hosting
export default defineConfig({
  server: {
    headers: {
      "Cross-Origin-Embedder-Policy": "require-corp",
      "Cross-Origin-Opener-Policy": "same-origin",
    },
  },
});
