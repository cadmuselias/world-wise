import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import eslint from "vite-plugin-eslint";

export default defineConfig({
  plugins: [
    react(),
    eslint({
      include: ["src/**/*.js", "src/**/*.jsx"],
      exclude: ["node_modules/**"],
      failOnWarning: false,
      failOnError: false,
      emitWarning: true,
      emitError: true,
    }),
  ],
  server: {
    hmr: {
      overlay: false,
    },
  },
});
