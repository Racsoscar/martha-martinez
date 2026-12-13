"""Pruebas del micrositio /empresas. Ejecutar: python3 -m pytest tests -q"""
import json, pathlib, pytest
from playwright.sync_api import sync_playwright

RAIZ = pathlib.Path(__file__).resolve().parent.parent
URL = (RAIZ / "empresas.html").as_uri()
INICIO = (RAIZ / "index.html").as_uri()


@pytest.fixture(scope="module")
def navegador():
    with sync_playwright() as p:
        b = p.chromium.launch()
        yield b
        b.close()


def abrir(navegador, respuesta=None, ancho=1280):
    pg = navegador.new_page(viewport={"width": ancho, "height": 900})
    envios = []

    def ruta(route):
        if route.request.method == "POST":
            envios.append(json.loads(route.request.post_data))
            route.fulfill(status=200, content_type="application/json",
                          body=json.dumps(respuesta or {"ok": True, "numero": 7}))
        else:
            route.fulfill(status=200, content_type="application/json", body="{}")

    pg.route("**/script.google.com/**", ruta)
    pg.goto(URL)
    return pg, envios


def llenar(pg):
    pg.fill("#cEmpresa", "Constructora Prueba SAS")
    pg.fill("#cNombre", "Ana Pérez")
    pg.fill("#cTelefono", "3001234567")
    pg.fill("#cPrendas", "Chaquetas de drill con logo")
    pg.fill("#cCantidad", "40")
    pg.check("#cDatos")


def test_valida_obligatorios(navegador):
    pg, envios = abrir(navegador)
    pg.click("#cEnviar")
    pg.wait_for_timeout(300)
    assert envios == []
    for c in ["#cEmpresa", "#cNombre", "#cTelefono", "#cPrendas", "#cCantidad"]:
        assert pg.get_attribute(c, "aria-invalid") == "true", c
    pg.close()


def test_envia_payload(navegador):
    pg, envios = abrir(navegador)
    llenar(pg)
    pg.click("#cEnviar")
    pg.wait_for_selector("#ok:not([hidden])", timeout=3000)
    assert len(envios) == 1
    d = envios[0]
    assert d["accion"] == "pedido"
    assert d["referencia"] == "COTIZACION-EMPRESA"
    assert d["tipo"] == "Cotización empresa"
    assert d["empresa"] == "Constructora Prueba SAS"
    assert d["nombre"] == "Ana Pérez" and d["telefono"] == "3001234567"
    assert d["cantidad"] == "40"
    assert d["autorizacionDatos"].startswith("Sí")
    pg.close()


def test_error_servidor(navegador):
    pg, envios = abrir(navegador, {"ok": False, "error": "Referencia no existe"})
    llenar(pg)
    pg.click("#cEnviar")
    pg.wait_for_function("document.querySelector('#msg').textContent.includes('Referencia no existe')", timeout=3000)
    assert pg.input_value("#cEmpresa") == "Constructora Prueba SAS"
    assert pg.is_enabled("#cEnviar")
    pg.close()


def test_sin_desborde_movil(navegador):
    pg, _ = abrir(navegador, ancho=360)
    assert pg.evaluate("document.documentElement.scrollWidth") <= 360
    pg.close()


def test_enlace_desde_inicio(navegador):
    pg = navegador.new_page()
    pg.route("**/script.google.com/**", lambda r: r.abort())
    pg.goto(INICIO)
    assert pg.locator('#nav .links a[href="empresas"]').count() == 1
    assert pg.locator('footer.foot a[href="empresas"]').count() == 1
    pg.close()


def test_inicio_oculta_referencia_de_cotizacion(navegador):
    prenda = {"referencia": "CH-001", "nombre": "Chaqueta Real", "categoria": "Chaquetas", "precio": 100000,
              "materiales": "Drill", "tallas": "S,M", "colores": "Negro:#000000", "estilo": "chamarra",
              "fotos": "", "disponible": "Bajo pedido", "descripcion": "", "actualizado": "2026-12-01"}
    cot = dict(prenda, referencia="COTIZACION-EMPRESA", nombre="Cotización de dotación (empresa)",
               categoria="Empresas", precio=0, tallas="Varias")
    pg = navegador.new_page()
    pg.route("**/script.google.com/**", lambda r: r.fulfill(
        status=200, content_type="application/json", body=json.dumps({"ok": True, "prendas": [prenda, cot]})))
    pg.goto(INICIO)
    pg.wait_for_selector("text=Chaqueta Real", timeout=5000)
    assert pg.locator("#grid").inner_text().count("Cotización de dotación") == 0
    assert "Empresas" not in pg.locator("#chips").inner_text()
    pg.close()
