# Ospina Catering

Landing de catering con React, TypeScript, Vite y Tailwind CSS. Dirección visual editorial con fondos completamente vino oscuro, texto crema y acentos dorados.

## Ejecutar localmente

Requisitos: Node.js 22 o superior y npm. Se incluye `.nvmrc` para usar Node 22.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Abre `http://localhost:8080`. La landing funciona sin credenciales de Supabase.

## Comandos

| Comando | Función |
| --- | --- |
| `npm run dev` | Desarrollo con recarga automática |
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
    content.ts             Datos de navegación, servicios, menús y proceso
    sections/              Hero, servicios, menús, galería, proceso y footer
    about.tsx              Presentación de gastronomía, logística y servicio
    contact.tsx            Enlace HTML de contacto, sin formulario
  assets/catering/         Fotografías locales
  integrations/supabase/   Cliente único para las funciones heredadas
  pages/                   Páginas de la plantilla y panel
public/
  images/ospi/             Fotografía de la sección de marca
  favicon.png              Favicon de Ospina Catering
  _redirects               Fallback SPA para Netlify
```

## Rutas

- `/`: Ospi Catering.
- `/revio`: portada anterior, conservada.
- `/brasaymantel`: propuesta anterior de catering, conservada.
- `/demo`: demostración del panel con datos locales.
- Las rutas de blog, autenticación y administración se conservan en `LegacyApp.tsx`.

El código heredado se carga cuando se visita una de sus rutas. Sus proveedores de autenticación y sus librerías de edición no se montan en la landing principal.

## Personalizar

- **Textos, servicios y menús:** `src/components/ospi/content.ts` y las secciones en `src/components/ospi/`. `src/pages/ospi.tsx` compone la página.
- **Logo:** se usa el archivo original `public/Gemini_Generated_Image_91axbm91axbm91ax.png` en el componente `Brand` de `atoms.tsx`, compartido por cabecera y pie. El átomo `Logo` también se usa a la izquierda de Quiénes somos, sin borde y con un tratamiento claro por CSS para contrastar con el vino.
- **Paleta:** variables `--ospi-*` en `src/index.css`.
- **Fotografías:** `src/assets/catering/` y `public/images/ospi/`. Las imágenes existentes son material de la propuesta visual; sustituirlas por fotografías verificadas del negocio antes del lanzamiento comercial.
- **Contacto:** edita el atributo `href` del `<a>` de `src/components/ospi/contact.tsx`. Se entrega como `href="mailto:"`, sin destinatario ficticio. Puedes sustituirlo por `mailto:TU_CORREO_REAL` o por tu enlace real de WhatsApp. El botón es un enlace HTML: no tiene manejadores de envío, formulario ni variables de entorno.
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

Ejecuta `npm run build` y publica `dist/`. Se incluyen fallback de rutas para Netlify (`public/_redirects`) y Vercel (`vercel.json`). En otro hosting configura las rutas de la SPA para devolver `index.html`. Las variables de Vite se incorporan al compilar: recompila después de cambiarlas.

GitHub almacena el código; subir el repositorio no publica automáticamente el sitio. GitHub Pages requiere adaptar la ruta base y el enrutamiento si se sirve bajo un subdirectorio.
