import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");

// Cloudflare Pages ya sirve index.html para rutas de la landing que no existen
// (mientras no haya un 404.html en la raíz). Una regla «/* /index.html 200»
// global es innecesaria y Wrangler la descarta por bucle infinito; además puede
// capturar los archivos del bundle. Por eso solo reescribimos las rutas del CRM,
// que viven en un subdirectorio con su propio index.html.
const crmRoutes = [
  "",
  "/inicio",
  "/seguimiento",
  "/calendario",
  "/clientes",
  "/herramientas",
  "/precios",
  "/trafico",
  "/usuarios",
];

const redirects = [
  "# Generado por scripts/prepare-cloudflare.mjs. No editar a mano.",
  "# Las rutas de la landing usan el fallback SPA nativo de Pages (sin 404.html).",
  "# El CRM tiene su propio index.html y necesita reescrituras explícitas.",
  ...crmRoutes.flatMap((route) => {
    if (!route) return ["/crm\t/crm/\t200"];
    return [`/crm${route}\t/crm/\t200`, `/crm${route}/\t/crm/\t200`];
  }),
  "",
].join("\n");

const headers = [
  "# Generado por scripts/prepare-cloudflare.mjs.",
  "/*",
  "  X-Content-Type-Options: nosniff",
  "  Referrer-Policy: strict-origin-when-cross-origin",
  "  X-Frame-Options: SAMEORIGIN",
  "",
].join("\n");

await mkdir(dist, { recursive: true });
await writeFile(path.join(dist, "_redirects"), redirects);
await writeFile(path.join(dist, "_headers"), headers);
console.log(`Reglas de Cloudflare generadas en ${dist}`);
