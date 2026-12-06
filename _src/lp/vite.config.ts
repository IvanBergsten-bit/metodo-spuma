import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "path";
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: { outDir: "dist", assetsDir: "lp-assets", emptyOutDir: true,
    rollupOptions: { input: { lp: resolve(__dirname, "imersao-processo/index.html"), obrigado: resolve(__dirname, "obrigado/index.html"), priv: resolve(__dirname, "imersao-processo/privacidade/index.html") } } },
});
