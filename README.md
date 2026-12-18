# Ospina Catering

Landing de catering con React, TypeScript, Vite y Tailwind CSS. Dirección visual editorial con fondos completamente vino oscuro, texto crema y acentos dorados.

## Ejecutar localmente

Requisitos: Node.js 22 o superior y npm. Se incluye `.nvmrc` para usar Node 22.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Abre `http://localhost:5187`. Si el puerto está ocupado, Vite avisa y se detiene. Para elegir otro puerto durante esa sesión, usa `npm run dev -- --port 5188`. La landing funciona sin credenciales de Supabase.

El formulario de contacto guarda las solicitudes en `localStorage` y las entrega al CRM. Para verlas, arranca el CRM con `npm run dev:crm` en otra terminal y abre `http://localhost:5187/crm/`. La landing proxyfía esa ruta al puerto 5188 para que ambos comparten origen y datos. `dev:crm` sincroniza primero la copia de despliegue `crm-app/` desde `../ospina-crm-prototipo/app` y sirve esa copia. Consulta `../ospina-crm-prototipo/app/README.md` para las cuentas de prueba.

## Comandos

| Comando | Función |
| --- | --- |
| `npm run dev` | Desarrollo con recarga automática |
| `npm run crm:sync` | Copia el CRM original a `crm-app/` (copia de despliegue) |
| `npm run dev:crm` | Sincroniza y arranca el CRM en `http://localhost:5188/crm/` |
| `npm run build:crm` | Compila `crm-app/` y lo copia a `dist/crm/` |
| `npm run build:combined` | Compila landing + CRM en `dist/` |
| `npm run build:cloudflare` | Como `build:combined` y genera `_redirects`/`_headers` para Pages |
| `npm run deploy:cloudflare` | Compila y sube `dist/` con Wrangler |
| `npm run lint` | Análisis estático |
| `npm run typecheck` | Comprobación de TypeScript |
| `npm run build` | Generar `dist/` para producción |
| `npm run preview` | Revisar el build localmente |
| `npm run check` | Ejecutar lint, tipos y build |

El flujo `.github/workflows/ci.yml` ejecuta `npm ci` y `npm run check` en los push y pull requests.

## Estructura

```text
src/
  App.tsx                  Router principal y carga diferida del legado
  LegacyApp.tsx            Rutas y proveedores de la plantilla anterior
  pages/ospi.tsx           Landing principal
  components/ospi/
    atoms.tsx              Marca, enlaces y encabezados reutilizables
    cards.tsx              Tarjetas con props tipadas y desestructuradas
    contact-form.tsx       Formulario de cotización validado, conectado al CRM
    content.ts             Datos de navegación, servicios, menús y proceso
    landing.css            Estilos adaptables, formulario y animaciones
    sections/              Hero, servicios, menús, galería, proceso y footer
    about.tsx              Presentación de gastronomía, logística y servicio
    contact.tsx            Sección de contacto; monta el formulario
  assets/catering/         Fotografías locales
  integrations/supabase/   Cliente único para las funciones heredadas
  lib/ospina-crm.ts        Contrato compartido con el CRM (localStorage y URL)
  pages/                   Páginas de la plantilla y panel
crm-app/                   Copia de despliegue del CRM (React + Vite, base /crm/)
scripts/                   Sincronización, copia del build y reglas de Cloudflare
public/
  images/ospi/             Fotografía de portada e isotipo
  favicon.png              Isotipo original en alta resolución
  _redirects               Fallback SPA para Netlify
render.yaml                Blueprint de Render (sitio estático combinado)
wrangler.toml              Proyecto de Cloudflare Pages
DEPLOY.md                  Guía paso a paso de ambos despliegues
```

## Rutas

- `/`: Ospi Catering.
- `/revio`: portada anterior, conservada.
- `/brasaymantel`: propuesta anterior de catering, conservada.
- `/demo`: demostración del panel con datos locales.
- `/crm/`: CRM funcional (cuando se arranca con `npm run dev:crm` o se publica con `npm run build:crm`).
- Las rutas de blog, autenticación y administración se conservan en `LegacyApp.tsx`.

El código heredado se carga cuando se visita una de sus rutas. Sus proveedores de autenticación y sus librerías de edición no se montan en la landing principal.

## Personalizar

- **Textos, servicios y menús:** `src/components/ospi/content.ts` y las secciones en `src/components/ospi/`. `src/pages/ospi.tsx` compone la página.
- **Logo.** La cabecera, el sello y el pie usan el isotipo de Ospina en `public/images/ospi/mark.png` con el color dorado aplicado por CSS. El archivo original de la marca se conserva en `public/`.
- **Paleta:** variables `--ospi-*` en `src/index.css`.
- **Fotografías:** `src/assets/catering/` y `public/images/ospi/`. Las imágenes existentes son material de la propuesta visual; sustituirlas por fotografías verificadas del negocio antes del lanzamiento comercial.
- **Contacto:** `src/components/ospi/contact-form.tsx` valida nombre, correo, teléfono, fecha, invitados y zona, y guarda cada solicitud como lead nuevo en `localStorage` (`ospina.crm.v1`). El panel de confirmación muestra la referencia y un enlace al CRM con el lead codificado en la URL (`VITE_CRM_URL`, por defecto `/crm`). No hay servidor de correo ni destinatario ficticio.
- **Supabase (opcional):** `VITE_SUPABASE_URL` y `VITE_SUPABASE_PUBLISHABLE_KEY` habilitan el acceso de usuarios y los servicios de datos heredados. Se necesita un proyecto con las tablas y políticas correspondientes: este repositorio no contiene sus migraciones. Las variables `VITE_*` son públicas; nunca pongas una clave `service_role` o privada.

Los menús son propuestas editoriales para personalizar. Confirmar oferta, datos de contacto, fotografías y condiciones reales del negocio antes de publicar.

## Preparar GitHub

`.gitignore` excluye dependencias, compilaciones, archivos `.env` y estado local de herramientas. `package-lock.json` es el lockfile de referencia para npm; el archivo `bun.lockb` procede del proyecto original y no se usa en CI.

Repositorio de GitHub: https://github.com/ruizexel/landing-page-ospi-cathering

La rama principal es `main`. Para continuar trabajando después de clonar el repositorio:

```bash
npm ci
npm run check
git add .
git commit -m "Describe el cambio realizado"
git push origin main
```

La referencia Git inválida recibida con el proyecto se guardó como `.git.invalid-backup`, excluida del repositorio. Se inicializó un historial nuevo porque el historial al que apuntaba esa referencia no estaba disponible.

## Desplegar

La guía completa está en [`DEPLOY.md`](DEPLOY.md). En resumen:

- **Cloudflare Pages:** connecta el repositorio, root directory = raíz del repo, build command `npm ci && npm ci --prefix crm-app && npm run build:cloudflare`, output `dist`, Node 22. O usa `npm run deploy:cloudflare` con Wrangler.
- **Render:** crea un Blueprint desde el repositorio; `render.yaml` ya define el sitio estático, el build y los rewrites de `/crm/*`.
- **Netlify/Vercel:** se conservan `public/_redirects` y `vercel.json`; el build debe ser `npm run build:combined`.

En todos los casos se publica un único sitio: landing en `/` y CRM en `/crm/`, con `localStorage` compartido. Si publicas los proyectos en dominios distintos, define `VITE_CRM_URL` con la URL del CRM: el enlace del panel de confirmación llevará el lead codificado y el CRM lo importará al abrirse. Las variables de Vite se incorporan al compilar: recompila después de cambiarlas.

No añadas un `404.html` en la raíz de `dist/` en Cloudflare: desactiva el fallback SPA de la landing. Las reglas de Cloudflare se generan solas en `build:cloudflare`.

GitHub almacena el código; subir el repositorio no publica automáticamente el sitio. GitHub Pages requiere adaptar la ruta base y el enrutamiento si se sirve bajo un subdirectorio.
