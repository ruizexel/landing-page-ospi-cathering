# Despliegue (Cloudflare Pages y Render)

La landing y el CRM se publican **juntos, en un único sitio estático**:

- `/` → landing de Ospina Catering
- `/crm/` → CRM (React + Vite, `base: "/crm/"`)

Así comparten origen y, por tanto, `localStorage`: el formulario guarda el lead y el CRM lo ve sin copiar nada entre dominios. El código del CRM que se compila está en `crm-app/`, una copia incluida en este repositorio para que el despliegue no dependa de la carpeta hermana `../ospina-crm-prototipo/app`.

## Antes de empezar

Requisitos: Node 22 o superior y npm (ambos proyectos declaran motores compatibles).

Si editas el CRM en `../ospina-crm-prototipo/app`, sincroniza la copia de despliegue y confírmala:

```bash
npm run crm:sync
npm ci && npm ci --prefix crm-app
npm run build:cloudflare
npm run verify:deploy
```

`build:cloudflare` hace tres cosas: compila la landing, compila `crm-app` y copia el resultado a `dist/crm/`, y genera `dist/_redirects` y `dist/_headers` adaptados a Cloudflare. `verify:deploy` comprueba que existan `dist/index.html`, `dist/crm/index.html`, los assets del CRM y una reescritura por ruta, sin regla global `/*`.

`VITE_CRM_URL` debe quedar **vacío** en el sitio combinado (valor por defecto `/crm`). Se lee al compilar: cambia la variable y vuelve a compilar.

## Cloudflare Workers (static assets)

El dashboard moderno de Cloudflare usa **Workers Builds** con Deploy command `npx wrangler deploy`. `wrangler.toml` debe declarar `[assets]` apuntando a `dist/` (no `pages_build_output_dir`).

### Opción A: Git integration (recomendada)

En Cloudflare dashboard → **Workers & Pages** → conecta el repositorio `landing-page-ospi-cathering`.

| Campo | Valor |
| --- | --- |
| Production branch | `main` |
| Root directory | La raíz del repositorio (donde está `wrangler.toml`) |
| Build command | `npm ci && npm ci --prefix crm-app && npm run build:cloudflare` |
| Deploy command | `npx wrangler deploy` |
| Node.js version | `22` |
| Variables de entorno | `VITE_CRM_URL` vacío o ausente |

Si el Build command queda solo en `bun run build` / `npm run build`, se publica la landing **sin** el CRM en `/crm/`. Usa `build:cloudflare`.

Si aparece *Missing entry-point to Worker script or to assets directory*, el repo no tiene `[assets] directory = "./dist"` en `wrangler.toml` (o sigue usando `pages_build_output_dir`). Haz push de la config de Workers y vuelve a desplegar.

No hace falta configurar rewrites a mano: `scripts/prepare-cloudflare.mjs` genera `dist/_redirects` con una regla por cada ruta del CRM. La landing usa `not_found_handling = "single-page-application"` en `wrangler.toml`. **No añadas un `404.html` en la raíz de `dist/`.**

> ¿Por qué no `/* /index.html 200`? Wrangler puede descartar esa regla por bucle y una regla `/*` puede capturar assets del bundle. Solo se reescriben las rutas conocidas del CRM hacia `/crm/`.

Tras el primer despliegue, verifica (ajusta el host: `*.workers.dev` o tu dominio):

```bash
curl -I https://TU-PROYECTO.workers.dev/
curl -I https://TU-PROYECTO.workers.dev/seguimiento      # 200 con la landing
curl -I https://TU-PROYECTO.workers.dev/crm/              # 200 con el CRM
curl -I https://TU-PROYECTO.workers.dev/crm/seguimiento   # 200 con el CRM
curl -I https://TU-PROYECTO.workers.dev/crm/assets/ARCHIVO.js  # application/javascript
```

### Opción B: Wrangler (subida directa)

```bash
npm ci && npm ci --prefix crm-app
npm run deploy:cloudflare   # build:cloudflare + wrangler deploy
```

Si el nombre del Worker es distinto, cambia `name` en `wrangler.toml`.

### Dominio propio y variable de entorno

En **Custom domains** añade tu dominio. Si publicas la landing y el CRM en dominios distintos, define `VITE_CRM_URL` en la compilación de la landing con la URL completa del CRM, por ejemplo `https://crm.tudominio.com/crm`. El botón «Ver en el CRM» llevará el lead codificado en `?lead=` y el CRM lo importará al abrirse. En ese caso el `localStorage` ya no es compartido: la transferencia ocurre solo mediante ese enlace.

## Render

El archivo `render.yaml` es un Blueprint: crea un sitio estático con el build y las reglas de enrutamiento ya definidas.

1. Sube este repositorio a GitHub/GitLab con `crm-app/` incluido.
2. Render dashboard → **New** → **Blueprint** → selecciona el repositorio y la rama `main`.
3. Render muestra un único servicio, `ospina-catering` (tipo *Static Site*). Confirma y despliega.

El Blueprint usa:

- `buildCommand`: `npm ci && npm ci --prefix crm-app && npm run build:cloudflare`
- `staticPublishPath`: `./dist`
- Rewrites: `/crm` y `/crm/*` → `/crm/index.html`; el resto → `/index.html`. Render sirve primero los archivos que existen, por lo que los assets de Vite no se reescriben.
- Cabeceras de seguridad básicas.

Si creas el sitio a mano en lugar del Blueprint, copia esos tres valores en **Settings → Build & Deploy** y las reglas en **Settings → Redirects/Rewrites**. No hace falta definir `VITE_CRM_URL`: con el sitio combinado se usa `/crm`.

La URL será `https://OSPINA-CATERING.onrender.com` y el CRM en `https://OSPINA-CATERING.onrender.com/crm/`.

## Comprobación funcional (en cualquiera de los dos)

1. Abre `/#contacto`, envía una cotización de prueba y confirma que aparece la referencia `LEAD-…`.
2. Pulsa **Ver en el CRM**: entra al login y accede con `maria@ospina.co` / `ospina2026`.
3. El lead debe aparecer en **Inicio** y en la columna **Nuevo** de **Seguimiento**. Ábrelo, añade una nota y muévelo de etapa.
4. Recarga `/crm/seguimiento` directamente (sin navegar desde dentro): debe cargar el CRM, no un 404.
5. Cambia a tema oscuro y recarga: se conserva.

## Limitaciones

- Todo se guarda en `localStorage` del navegador: otro dispositivo o modo incógnito no ve esos leads. Es un prototipo sin backend ni correo real.
- Si borras los datos del sitio, el CRM los reinicia con los 8 leads de ejemplo.
- Las cuentas y contraseñas son de demostración; **no** son seguras para producción. Tras 5 intentos fallidos se bloquea 15 minutos.
- Nunca añadas `404.html` en la raíz `dist/` de Cloudflare Pages: desactiva el fallback SPA de la landing.
