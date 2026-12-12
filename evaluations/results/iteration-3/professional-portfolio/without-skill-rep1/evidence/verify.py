import re, pathlib, sys
root = pathlib.Path(__file__).resolve().parent.parent
html = (root/"index.html").read_text(encoding="utf-8")
css = (root/"styles.css").read_text(encoding="utf-8")
js = (root/"script.js").read_text(encoding="utf-8")
checks = []
def check(name, ok, detail=""):
    checks.append((name, bool(ok), detail))

check("lang es", 'lang="es"' in html)
check("skip link a #contenido", 'class="skip-link" href="#contenido"' in html)
check("main#contenido presente", 'id="contenido"' in html)
ids = set(re.findall(r'id="([^"]+)"', html))
anchors = set(re.findall(r'href="#([^"]+)"', html))
check("todas las anclas internas resuelven", anchors <= ids, f"anclas={sorted(anchors)} faltan={sorted(anchors-ids)}")
for need in ["proyectos","cuaderno","semillas","metodo","contacto"]:
    check(f"seccion #{need}", need in ids)
check("identificado como demo/ficticio", html.count("demostración")>=2 and "ficticios" in html)
check("correo demo etiquetado", "mara@portfolio.example" in html and "demostración" in html)
check("sin fuentes/remotos http en html/css", not re.search(r"https?://", html+css) and "@import" not in css and "fonts.g" not in (html+css))
check("sin <img> (no fingir fotos)", "<img" not in html.lower())
check("diagramas etiquetados representacion", html.count("Representación del proceso")>=2)
check("rol Mara explicito caso1 (no entrevistas/fotos)", "No realizó las entrevistas" in html and "No tomó las fotografías" in html)
check("decision caso1 narracion/citas/notas", all(w in html for w in ["Narración","Citas","Notas de contexto"]))
check("resultado caso1 32 paginas, sin ventas", "32 páginas" in html)
check("rol caso2 jerarquia/fichas + 6 tipos", "seis tipos de ficha" in html.lower())
check("sin metricas porcentuales inventadas", "%" not in html and "porcentual" in html)  # solo negacion
check("foco visible :focus-visible", ":focus-visible" in css)
check("prefers-reduced-motion", "prefers-reduced-motion" in css)
check("viewport movil", 'name="viewport"' in html)
check("breakpoint movil 720px", "max-width:720px" in css)
check("targets min 48px en .btn", "min-height:48px" in css)
check("interactivos nativos <a>/<button>", "<button" in html and html.count("<a ")>=5)
check("aria-live feedback copia", 'aria-live="polite"' in html)
check("js sin dependencias/remotos", "http" not in js)
check("2 <article> de caso", html.count("<article")>=2)
# balance basico etiquetas principales
for tag in ["section","article","header","main","footer","nav"]:
    check(f"cierre </{tag}> balanceado", html.count(f"<{tag}")==html.count(f"</{tag}>"), f"{html.count(f'<{tag}')} vs {html.count(f'</{tag}>')}")

failed=[c for c in checks if not c[1]]
for name,ok,detail in checks:
    print(("PASS" if ok else "FAIL"), "-", name, ("| "+detail) if detail else "")
print(f"\nTotal: {len(checks)-len(failed)}/{len(checks)} PASS")
sys.exit(1 if failed else 0)
