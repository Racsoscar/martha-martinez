# Micrositio de dotaciones para empresas — diseño (aprobado 2026-12-13)

## Intención
Martha Martínez ya ha hecho dotaciones para empresas constructoras (para sus empleados). Oscar quiere un micrositio que ofrezca ese servicio, publicarlo ya con una base y luego alimentarlo con lo que Martha suministre.

## Metas / no metas
- Meta: página `/empresas` dentro del mismo sitio (Cloudflare Pages, rama `main`), con formulario de cotización.
- Meta: las cotizaciones llegan a los mismos correos que los pedidos del catálogo.
- No meta: tocar el Apps Script ahora; administrar el contenido desde el panel (más adelante).
- Anti-meta: inventar clientes, cifras o servicios que Martha no ha confirmado.

## Enfoques considerados
- **A. Página propia en el mismo sitio (elegida):** misma marca, una sola publicación, sin duplicar mantenimiento.
- B. Sitio/repo separado: más independiente, pero doble mantenimiento.
- (Sección dentro de la página principal: descartada, Oscar pidió micrositio.)

## Diseño
- `empresas.html` (servida como `/empresas`), mismo estilo visual que `index.html`.
- Secciones: hero con CTA "Pedir cotización"; qué hacemos (chaquetas/chamarras de trabajo en drill y gabardina, logo bordado o estampado, tallas para todo el equipo); trabajos realizados (espacio "próximamente"); cómo trabajamos (cotizas → muestra → producción y entrega); formulario; pie igual al del sitio (RUT, política de datos, autoría).
- Formulario: empresa*, NIT, contacto*, cargo, teléfono*, correo, prendas*, cantidad aproximada*, ¿logo?, fecha deseada, notas, autorización de datos*.
- Envío: POST a `CONFIG.apiUrl` con `accion:"pedido"`, `referencia:"COTIZACION-EMPRESA"`, `tipo:"Cotización empresa"` y cada dato en su propio campo, más un resumen en `notas`. Así llega por el mismo canal de correo/hoja sin cambiar el script.
- Riesgo: si el script valida la referencia contra el catálogo, rechazará el envío; se verifica con una cotización de prueba y, si falla, se le entrega a Oscar el fragmento para el script.
- Enlace "Empresas" en el menú y el pie de `index.html`.

## Queda al constructor
Textos exactos, maquetación responsiva, mensajes de validación.
