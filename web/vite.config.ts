import path from "path"
import { fileURLToPath } from "url"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const viteCacheDir = path.join(process.env.TMPDIR ?? "/tmp", "videobelajar-web-vite-cache")

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss()],
  cacheDir: viteCacheDir,
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
