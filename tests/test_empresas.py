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
                          body=json.dumps(respuesta or {"ok": True, "numero": "COT-001"}))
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
    pg.fill("#cNotas", "Entrega en obra")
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
    assert "COT-001" in pg.inner_text("#okNum")
    assert len(envios) == 1
    d = envios[0]
    assert d["accion"] == "cotizacion"
    assert "referencia" not in d and "talla" not in d
    assert d["prendas"] == "Chaquetas de drill con logo"
    assert d["notas"] == "Entrega en obra"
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



@pytest.mark.parametrize("pagina", ["empresas.html", "index.html"])
def test_saludo_navideno_aparece(navegador, pagina):
    pg = navegador.new_page()
    pg.route("**/script.google.com/**", lambda r: r.abort())
    pg.goto((RAIZ / pagina).as_uri() + "?navidad=1")
    pg.wait_for_selector("#xmas.on", timeout=3000)
    assert "Feliz Navidad" in pg.inner_text("#xmas")
    pg.click(".xmas-x")
    pg.wait_for_selector("#xmas", state="detached", timeout=3000)
    pg.close()


IG = "https://www.instagram.com/marthamartinez_creaciones/"


@pytest.mark.parametrize("pagina", ["empresas.html", "index.html"])
def test_enlaces_a_instagram(navegador, pagina):
    pg = navegador.new_page(viewport={"width": 390, "height": 844})
    pg.route("**/script.google.com/**", lambda r: r.abort())
    pg.goto((RAIZ / pagina).as_uri())
    for zona in ["nav", "footer"]:
        a = pg.locator(f'{zona} a[href="{IG}"]')
        assert a.count() == 1, zona
        assert a.get_attribute("target") == "_blank" and "noopener" in a.get_attribute("rel")
    assert pg.locator(f'nav a[href="{IG}"]').is_visible()  # también en celular
    assert "@marthamartinez_creaciones" in pg.inner_text("footer")
    pg.close()


@pytest.mark.parametrize("pagina,palabra", [("empresas.html", "cotizar"), ("index.html", "catálogo")])
def test_boton_whatsapp(navegador, pagina, palabra):
    from urllib.parse import urlparse, parse_qs
    pg = navegador.new_page(viewport={"width": 390, "height": 844})
    pg.route("**/script.google.com/**", lambda r: r.abort())
    pg.goto((RAIZ / pagina).as_uri())
    a = pg.locator("a.wa-flotante")
    assert a.count() == 1 and a.is_visible()
    u = urlparse(a.get_attribute("href"))
    assert u.netloc == "wa.me" and u.path == "/573112113538"
    assert palabra in parse_qs(u.query)["text"][0]
    assert a.get_attribute("target") == "_blank" and "noopener" in a.get_attribute("rel")
    pg.close()


@pytest.mark.parametrize("pagina", ["empresas.html", "index.html"])
def test_boton_musica_navidena(navegador, pagina):
    pg = navegador.new_page()
    pg.add_init_script("HTMLMediaElement.prototype.play=function(){this._sonando=true;return Promise.resolve()};"
                       "HTMLMediaElement.prototype.pause=function(){this._sonando=false};")
    pg.route("**/script.google.com/**", lambda r: r.abort())
    pg.goto((RAIZ / pagina).as_uri() + "?navidad=1")
    b = pg.locator("button.xm-musica")
    assert b.count() == 1 and b.get_attribute("aria-pressed") == "false"
    assert pg.evaluate("document.querySelector('audio.xm-audio').getAttribute('src')").endswith("audio/vals-navidad.mp3")
    assert pg.evaluate("document.querySelector('audio.xm-audio').preload") == "none"
    b.click()
    assert b.get_attribute("aria-pressed") == "true"
    assert pg.evaluate("document.querySelector('audio.xm-audio')._sonando") is True
    b.click()
    assert b.get_attribute("aria-pressed") == "false"
    pg.close()


def test_sin_musica_fuera_de_temporada(navegador):
    pg = navegador.new_page()
    pg.route("**/script.google.com/**", lambda r: r.abort())
    pg.goto((RAIZ / "empresas.html").as_uri() + "?navidad=0")
    assert pg.locator("button.xm-musica").count() == 0
    pg.close()
