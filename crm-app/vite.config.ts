import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

export default defineConfig({
  base: "/crm/",
  plugins: [react()],
  // El CRM usa CSS propio: evita que Vite busque el postcss.config.js de la landing.
  css: { postcss: {} },
  server: {
    port: 5188,
    strictPort: true,
  },
  preview: {
    port: 5188,
    strictPort: true,
  },
});
