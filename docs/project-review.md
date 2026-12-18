# Revisión del proyecto

## Inventario y estado recibido

El repositorio contiene una SPA de React 18 y Vite 5 con TypeScript, Tailwind, componentes Radix/shadcn, Framer Motion, un blog con editor TipTap, paneles de usuario, datos de demostración e integración de autenticación de Lovable/Supabase. Los recursos incluyen fotografías de catering y una colección de imágenes, iconos y animaciones de la plantilla financiera Revio.

La ruta principal ya apuntaba a Ospi, pero cinco de sus seis secciones estaban vacías y reservaban una pantalla completa. El roadmap registra como confirmados seis años de experiencia y más de 250 eventos; otros detalles de historia y la cifra de ingredientes frescos no tienen respaldo adicional. El README era genérico, el HTML precargaba imágenes financieras y los metadatos sociales usaban una captura remota de la plantilla. Había dos instancias del cliente Supabase y claves duplicadas en la configuración de Tailwind.

## Cambios aplicados

- Landing completa en `/`: portada, esencia, servicios, propuestas de menú, galería, proceso, contacto y pie de página.
- Paleta original mantenida con serif editorial, fotografías locales, contraste de superficies y ritmo de espacios adaptable.
- Conservación de los dos datos confirmados en el roadmap: más de 250 eventos y seis años de experiencia. Se retiraron otras afirmaciones cuantitativas sin respaldo.
- Contacto simplificado por petición del usuario: un enlace HTML editable, sin formulario ni lógica de envío (decisión posteriormente revertida; véase «Integración landing ↔ CRM»).
- Navegación móvil con cierre por Escape, enlaces ocultos fuera del orden de tabulación, controles con foco visible, salto al contenido y respeto al movimiento reducido.
- Rutas heredadas preservadas y separadas mediante importación diferida. Portada sin proveedor de autenticación.
- Unificación del cliente Supabase y desactivación de la inicialización de sesión cuando faltan credenciales.
- README, ejemplo de entorno, versión de Node, scripts de comprobación, CI y fallback SPA de hosting.
- Favicon de Ospi y limpieza de metadatos e imágenes precargadas ajenas a catering.

## Límites y trabajo posterior

- La referencia `.git` original era inválida. Se respaldó fuera del seguimiento y se inicializó un historial nuevo en `main`; el historial original no estaba disponible.
- El sistema heredado mantiene la marca, textos en inglés y SEO de Revio. No debe confundirse con contenido comercial de Ospi. Se conserva para respetar las rutas existentes.
- No se recibieron migraciones de base de datos. Autenticación, perfiles y blog necesitan configurar un backend compatible para producción.
- Los datos comerciales, contacto y fotografías del negocio necesitan confirmación. Las imágenes reutilizadas son referencias visuales del proyecto recibido.
- La landing no incorpora pasarela de pagos, reservas ni envío de formularios mediante servidor. El CRM se añadió después como aplicación estática local (véase «Integración landing ↔ CRM»).
- Las dependencias y funciones heredadas se conservan. Una retirada futura debe decidir qué rutas se van a mantener.

## Validación realizada

- `npm run check`: correcto (ESLint sin errores, TypeScript y build de producción). ESLint conserva ocho avisos de Fast Refresh en módulos compartidos heredados. El build avisa del tamaño del bloque legado y del uso de `eval` interno de Lottie.
- Chromium: sin errores de ejecución en `/` y `/revio`; la portada no carga `LegacyApp` al entrar.
- Sin desbordamiento horizontal en 1440, 390 y 320 píxeles.
- Menú móvil: abre, cierra con Escape, devuelve el foco al botón y cierra al navegar.
- La versión inicial validó el formulario y la copia de resumen. En la revisión posterior se retiró el formulario por petición del usuario.
- Revisión visual mediante capturas de escritorio y móvil.
- `npm audit fix`: aplicadas correcciones dentro de los rangos compatibles, de 30 avisos iniciales (incluido uno crítico) a 16 (13 moderados y 3 altos). Persisten avisos en el árbol de Vite/esbuild, herramientas de lint/CSS, React Router y Zod. Algunas soluciones requieren migraciones principales; no se aplicó `--force`. La preparación del repositorio no equivale a una auditoría de seguridad completada.

## Refinamiento de presentación

- Identidad alineada con el logo proporcionado: Ospina Catering. Se conserva el archivo original de `public` y se comparte mediante el componente `Brand`.
- Primera sección sin fotografía ni contraste de imagen: tipografía protagonista, fondo vino y líneas circulares sutiles hechas en CSS.
- Presentación integral de gastronomía, planeación, montaje, coordinación y servicio. Este alcance se refleja en la portada, quiénes somos, servicios y proceso.
- Página descompuesta en átomos reutilizables, tarjetas con props tipadas y desestructuradas, contenido y secciones independientes. La página principal solo compone las secciones.
- Contacto: un `<a href="mailto:">` editable en `contact.tsx`; falta definir el destino real. Se retiraron estado, portapapeles, campos y configuración de correo por entorno.

Validación del refinamiento: `npm run check` correcto. Chromium confirmó logo cargado, ausencia de imágenes en la primera sección, ausencia de formularios y contacto mediante `<a>`. Sin desbordamiento horizontal en 1440, 1024, 768, 390 y 320 píxeles; menú móvil, Escape y navegación por anclas correctos, sin errores de ejecución. Capturas de escritorio, móvil y contacto revisadas.

## Ajuste de identidad en vino oscuro

Fondos de todas las secciones, tarjetas, navegación y pie en tonos vino oscuro. Se retiraron superficies crema y negras. Logos sin borde; Quiénes somos muestra el logo a la izquierda y la presentación a la derecha (apilados en móvil). El logo de presentación usa un tratamiento claro por CSS, sin modificar el archivo original. Se mantiene la transición del nav al bajar y la navegación suave por anclas, con respeto al movimiento reducido.

## Preparación de Git

Referencia Git inválida preservada en `.git.invalid-backup` (ignorada). Repositorio inicializado en `main`, con destino `https://github.com/ruizexel/landing-page-ospi-cathering.git`. Variables de entorno, dependencias, compilación y estado local excluidos; `.env.example`, lockfile npm, documentación y CI incluidos.

## Integración landing ↔ CRM

El enlace `mailto:` vacío se sustituyó por un formulario de cotización (`src/components/ospi/contact-form.tsx`) con validación de nombre, correo, teléfono, tipo de evento, fecha, invitados y zona. Cada envío crea un lead en `localStorage` mediante el contrato de `src/lib/ospina-crm.ts`; la pantalla de confirmación muestra la referencia y un enlace al CRM que transporta el lead codificado en la URL cuando los proyectos no comparten dominio.

El prototipo del CRM se convirtió en una aplicación funcional en `../ospina-crm-prototipo/app` (React, TypeScript y Vite): login por roles, inicio con métricas reales, tablero con drag & drop y detalle de lead, calendario, clientes, herramientas, precios con simulador, tráfico y usuarios. Persiste en `localStorage` y escucha el evento `storage` para reflejar los leads de la landing en tiempo real. En desarrollo, el servidor de la landing proxyfía `/crm` al puerto 5188; en producción, `npm run build:crm` deja la aplicación en `dist/crm/`.

Validación: `npm run check` correcto en la landing; `npm run typecheck` y `npm run build` correctos en el CRM. La compilación de la landing mantiene los avisos ya documentados sobre el bloque heredado y `eval` de Lottie.

## Preparación de despliegue

Para que el despliegue sea autocontenido, el código del CRM se copió a `crm-app/` dentro de este repositorio. `npm run crm:sync` refresca esa copia desde `../ospina-crm-prototipo/app`; los builds de nube usan solo `crm-app/`. `build:cloudflare` genera `dist/_redirects` con una reescritura explícita por ruta del CRM y `dist/_headers` con cabeceras de seguridad. Se evitó la regla global `/* /index.html 200` porque Wrangler la descarta por bucle y puede servir HTML en lugar de los archivos del bundle; la landing se apoya en el fallback SPA nativo de Pages, que exige no publicar un `404.html` en la raíz.

`render.yaml` describe un sitio estático único con build `npm ci && npm ci --prefix crm-app && npm run build:cloudflare`, salida `dist/` y rewrites para `/crm` y `/crm/*`. `wrangler.toml` fija el proyecto de Pages y su directorio de salida. `DEPLOY.md` documenta ambos flujos, la opción con dominios separados (transferencia del lead por `?lead=`) y la comprobación funcional posterior.

Validación: `npm run build:cloudflare` genera `dist/index.html`, `dist/crm/index.html` y `dist/_redirects`; `dist/_redirects` contiene las nueve rutas del CRM sin regla global; `render.yaml` y `wrangler.toml` se incluyen en el repositorio.
