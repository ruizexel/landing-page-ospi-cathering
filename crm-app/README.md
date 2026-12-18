# Ospina Catering · CRM funcional

Aplicación interna de clientes, cotizaciones y eventos, construida con React 18, TypeScript y Vite a partir del prototipo visual que se conserva en `../` (`index.html`, `assets/crm.css`, `src/screens.js`).

## Ejecutar

```bash
cd app
npm install
npm run dev
```

Abre `http://localhost:5188/crm/`. Para desarrollar junto a la landing, arranca también `npm run dev` en `../../landing-ospi-catering` y entra por `http://localhost:5187/crm/`: la landing proxyfía `/crm` al puerto 5188 y ambos comparten `localStorage`.

### Cuentas de prueba

Contraseña para todas: `ospina2026`.

| Rol | Correo | Alcance |
| --- | --- | --- |
| Dueña | `maria@ospina.co` | Acceso total |
| Asesor | `asesor@ospina.co` | Inicio, seguimiento, clientes, calendario y herramientas |
| Organizador | `organizador@ospina.co` | Calendario de eventos confirmados |
| Cocina | `cocina@ospina.co` | Calendario de eventos confirmados |

Tras 5 intentos fallidos el acceso se bloquea 15 minutos. La sesión y el tema claro/oscuro se recuerdan en el navegador.

## Conexión con la landing

El formulario de `../../landing-ospi-catering` guarda cada solicitud en `localStorage` bajo la clave `ospina.crm.v1`, con el contrato definido en `src/lib/ospina-crm.ts` (id, fecha, contacto, evento, invitados, zona, etapa `nuevo`, notas). Este CRM:

1. Si la clave no existe, la inicializa con leads de ejemplo.
2. Al abrirse, lee el parámetro `?lead=<base64url>` que envía el formulario cuando ambos proyectos están en dominios distintos, importa el lead si no existe y limpia la URL.
3. Escucha el evento `storage` para reflejar en vivo los leads creados por la landing cuando comparten origen.

Para apuntar el botón «Ver en el CRM» a otra URL, define `VITE_CRM_URL` en el proyecto de la landing.

## Funcionalidades

- Inicio con KPIs calculados desde los leads, etapas, próximos eventos y atención pendiente.
- Tablero de seguimiento con 5 etapas, filtros, vista lista, drag & drop y panel lateral de detalle (notas, edición, cotización, WhatsApp, Google Calendar, eliminación).
- Calendario mensual con eventos filtrados por rol.
- Clientes con búsqueda, orden, paginación y creación manual.
- Herramientas: conexiones MCP, asistente IA simulado y automatización de Calendar.
- Precios y reglas: combos, zonas, descuentos, recargos, interés y simulador en vivo.
- Tráfico de la web: visitas de ejemplo y formularios reales del CRM.
- Usuarios y roles: invitaciones, activación/desactivación, matriz de permisos, seguridad y registro de actividad.

## Comprobaciones

```bash
npm run typecheck
npm run build
```

## Despliegue bajo `/crm/`

La base de Vite es `/crm/`. Compila y copia el resultado dentro de la landing:

```bash
cd ../../landing-ospi-catering
npm run build:crm
```

El resultado queda en `dist/crm/`. La landing ya incluye rewrites para Netlify (`public/_redirects`) y Vercel (`vercel.json`) que sirven `/crm/*` sin interferir con los archivos con extensión.
