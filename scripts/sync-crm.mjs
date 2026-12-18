import { cp, mkdir, rm, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.resolve(root, "../ospina-crm-prototipo/app");
const destination = path.join(root, "crm-app");
const entries = ["src", "index.html", "package.json", "package-lock.json", "tsconfig.json", "vite.config.ts", "README.md", ".gitignore"];

try {
  await stat(path.join(source, "src"));
} catch {
  console.log("No está el proyecto CRM original al lado de la landing; se usa crm-app tal cual.");
  process.exit(0);
}

for (const entry of entries) {
  await rm(path.join(destination, entry), { recursive: true, force: true });
}

await mkdir(destination, { recursive: true });

for (const entry of entries) {
  await cp(path.join(source, entry), path.join(destination, entry), { recursive: true });
}

console.log(`CRM sincronizado: ${source} → ${destination}`);
console.log("Los node_modules instalados en crm-app se conservan.");
