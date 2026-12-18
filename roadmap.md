# Ospi Catering — roadmap

## Completado

- [x] Isotipo dorado en cabecera, presentación y pie, identidad Ospina Catering.
- [x] Componentes separados en átomos, tarjetas y secciones, con props tipadas y desestructuradas.

- [x] Landing principal en `/`; portada anterior conservada en `/revio`.
- [x] Fondo completamente vino oscuro, con texto crema y acentos dorados.
- [x] Portada con carrusel fotográfico, efectos de desplazamiento y navegación por sección activa.
- [x] Sección de marca con fotografía y datos confirmados.
- [x] Servicios, propuestas de menú, galería y proceso.
- [x] Contacto resuelto primero con un enlace HTML editable y después sustituido por el formulario conectado al CRM.
- [x] Navegación móvil, foco visible y movimiento reducido.
- [x] Separación de la portada y el sistema heredado.
- [x] Formulario de cotización validado que registra leads en `localStorage` y abre el CRM con el lead cargado.
- [x] CRM funcional en React (inicio, tablero, calendario, clientes, herramientas, precios, tráfico, usuarios y roles) con datos en `localStorage`, cuentas por rol y temas claro/oscuro.
- [x] Copia autocontenida del CRM en `crm-app/` y script `crm:sync` para desplegar sin carpetas hermanas.
- [x] Configuración de Cloudflare Pages (`wrangler.toml`, rewrites generados) y Render (`render.yaml`), con guía en `DEPLOY.md`.
- [x] README, variables de entorno, CI y comprobaciones de código.

## Pendiente para lanzamiento

- [x] Definir el destino del contacto: el formulario registra la solicitud y la entrega al CRM (sin correo ficticio).
- [ ] Confirmar textos de la oferta y sustituir referencias visuales por fotografías del negocio.
- [x] Inicializar un repositorio Git válido en `main` y definir el remoto de GitHub indicado por el usuario.
- [ ] Elegir dominio y hosting; configurar metadatos sociales con URL e imagen definitivas.
- [ ] Planificar migraciones para resolver los avisos de seguridad restantes; ver `docs/project-review.md`.
- [ ] Si se conserva el panel, configurar Supabase y comprobar sus tablas, permisos y autenticación.

## Datos del negocio confirmados previamente

- Años de experiencia: 6.
- Eventos realizados: +250.
