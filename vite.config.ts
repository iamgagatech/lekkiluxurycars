import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// https://vite.dev/config/
export default defineConfig({
  // The site is deployed as a GitHub Pages project site at /lekkiluxurycars/
  base: "/lekkiluxurycars/",

  plugins: [react(), tailwindcss(), viteSingleFile()],

  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },

  server: {
    host: "0.0.0.0",
    // The app is previewed through a proxy host that changes per session.
    allowedHosts: true,
  },

  preview: {
    host: "0.0.0.0",
    allowedHosts: true,
  },
});
