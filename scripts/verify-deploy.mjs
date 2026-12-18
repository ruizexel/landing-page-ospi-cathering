import { access, readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const errors = [];

const rootFiles = ["render.yaml", "wrangler.toml"];
const distFiles = ["index.html", "crm/index.html", "_redirects", "_headers"];

for (const file of rootFiles) {
  try {
    await access(path.join(root, file));
  } catch {
    errors.push(`Falta ${file}`);
  }
}

for (const file of distFiles) {
  try {
    await access(path.join(dist, file));
  } catch {
    errors.push(`Falta dist/${file}`);
  }
}

const assets = await readdir(path.join(dist, "crm", "assets")).catch(() => []);
if (!assets.some((file) => file.endsWith(".js"))) errors.push("No hay JavaScript compilado en dist/crm/assets/");

const redirects = await readFile(path.join(dist, "_redirects"), "utf8").catch(() => "");
if (/^\/\*\s/m.test(redirects)) errors.push("Hay una regla global /* en _redirects: puede capturar los archivos del bundle");
for (const route of ["inicio", "seguimiento", "calendario", "clientes", "herramientas", "precios", "trafico", "usuarios"]) {
  if (!redirects.includes(`/crm/${route}\t`)) errors.push(`Falta la reescritura de /crm/${route}`);
}

if (errors.length) {
  console.error("Despliegue no verificado:");
  for (const error of errors) console.error(` - ${error}`);
  process.exit(1);
}

console.log("Despliegue verificado: landing + CRM, reglas de Cloudflare y configuración de Render presentes.");
