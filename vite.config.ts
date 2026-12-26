import { fileURLToPath, URL } from "node:url"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

export default defineConfig({
  // Relative URLs, so the site works at a domain root and under /<repo>/.
  base: "./",
  // GitHub Pages can serve this folder straight from the main branch.
  build: { outDir: "docs" },
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
})
