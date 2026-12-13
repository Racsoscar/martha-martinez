# Micrositio de dotaciones para empresas — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Página `/empresas` con la oferta de dotaciones y un formulario de cotización que llega por el mismo canal (correo + hoja) que los pedidos.

**Architecture:** Un archivo estático `empresas.html` autocontenido (estilos y script en línea, como `index.html`), que reutiliza fuentes, logos, tokens de color y el diálogo de política de datos. El formulario hace POST a la misma URL `/exec` del Apps Script con `accion:"pedido"`.

**Tech Stack:** HTML/CSS/JS sin dependencias; pruebas con Playwright (Python) contra el archivo local, interceptando la llamada al script.

**Spec:** `docs/superpowers/specs/2026-12-13-micrositio-empresas-design.md`

## Global Constraints
- Mismos tokens de `:root`, fuentes `fonts/*.woff2` y logos `img/logo-color.png` / `img/logo-claro.png` que `index.html`.
- `apiUrl` idéntica a la de `index.html`.
- Payload: `accion:"pedido"`, `referencia:"COTIZACION-EMPRESA"`, `tipo:"Cotización empresa"`, campos `empresa, nit, nombre, cargo, telefono, correo, prendas, cantidad, logo, fecha, notas, autorizacionDatos`.
- Obligatorios: empresa, contacto, teléfono (≥7 dígitos), prendas, cantidad, autorización de datos.
- No inventar clientes ni cifras; "Trabajos realizados" muestra "Próximamente".
- Pie: RUT 51704259-8, política de datos, "Diseño y desarrollo web: Oscar Oviedo".

## Review Focus
- Envío sin conexión o con error del script: mensaje claro y los datos siguen en el formulario.
- Respuesta `{ok:false,error}` del script (p. ej. referencia rechazada): se muestra el error del servidor.
- Doble clic en Enviar: un solo envío (botón deshabilitado mientras envía).
- Celular de 360 px: formulario usable, sin desbordes horizontales.
- `nombre`/`telefono` mantienen los mismos nombres de campo que el pedido, para que el correo del script los muestre.

---

### Task 1: Página `empresas.html` con formulario y envío

**Files:**
- Create: `empresas.html`
- Test: `tests/test_empresas.py`

**Interfaces:**
- Produces: `/empresas` (Cloudflare sirve `empresas.html` sin extensión); `<form id="cotizar">`; mensaje `#msg`; vista de éxito `#ok`.

- [ ] **Step 1: Write the failing tests** (`tests/test_empresas.py`, Playwright, `page.route("**/script.google.com/**")`)
  - `test_valida_obligatorios`: enviar vacío → no hay POST, `[aria-invalid=true]` en empresa, contacto, teléfono, prendas, cantidad.
  - `test_envia_payload`: llenar todo + autorizar → POST con `accion=="pedido"`, `referencia=="COTIZACION-EMPRESA"`, `tipo=="Cotización empresa"`, `empresa`, `cantidad`, `autorizacionDatos` empieza con "Sí"; respuesta `{ok:true,numero:7}` → `#ok` visible.
  - `test_error_servidor`: respuesta `{ok:false,error:"Referencia no existe"}` → `#msg` contiene "Referencia no existe" y el campo empresa conserva su valor.
  - `test_sin_desborde_movil`: viewport 360 → `document.documentElement.scrollWidth <= 360`.
- [ ] **Step 2: Run** `python3 -m pytest tests/test_empresas.py -q` → FAIL (archivo no existe)
- [ ] **Step 3: Implement `empresas.html`** con hero, "Qué hacemos", "Trabajos realizados (próximamente)", "Cómo trabajamos", formulario, pie y diálogo de política copiado de `index.html`.
- [ ] **Step 4: Run tests** → PASS
- [ ] **Step 5: Commit** `git add empresas.html tests/test_empresas.py && git commit -m "Micrositio de dotaciones para empresas"`

### Task 2: Enlaces desde el sitio principal

**Files:**
- Modify: `index.html` (menú `.links` y pie `.foot-legal`)
- Test: `tests/test_empresas.py`

- [ ] **Step 1: Test** `test_enlace_desde_inicio`: `index.html` tiene `a[href="empresas"]` en `#nav .links` y en `footer.foot`.
- [ ] **Step 2: Run** → FAIL
- [ ] **Step 3: Add** `<a href="empresas">Empresas</a>` en ambos lugares.
- [ ] **Step 4: Run all tests** → PASS; revisar captura de escritorio y móvil.
- [ ] **Step 5: Commit y push a `main`.**
