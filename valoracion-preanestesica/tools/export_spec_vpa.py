# -*- coding: utf-8 -*-
"""Exporta la especificación de la valoración preanestésica a JSON para la página web.
Ejecuta el mismo generador del PDF (make_vpa_pdf.Vpa) y registra, en orden, el nombre exacto
de cada campo, para que la página llene el PDF original. Comprueba que los nombres existan en el PDF.
Uso: python3 export_spec_vpa.py <dir_fuentes_generador> <Valoracion_preanestesica_rellenable.pdf> <salida.json>"""
import json, os, re, sys, tempfile

src, pdf, salida = sys.argv[1:4]
sys.path.insert(0, src)
import make_pdf as M  # noqa: E402
import make_vpa_pdf as V  # noqa: E402
from spec_vpa import VPA, REEV  # noqa: E402
from pypdf import PdfReader  # noqa: E402

log = []


class Rec(V.Vpa):
    def tf(self, name, *a, **k):
        log.append(name)
        return super().tf(name, *a, **k)

    def cb(self, name, *a, **k):
        log.append(name)
        return super().cb(name, *a, **k)


M.used.clear(); M.calc_fields.clear()
d = Rec(os.path.join(tempfile.mkdtemp(), "x.pdf"))
d.run(VPA); d.run(REEV)
names = iter([n for n in log if not re.match(r"p\d+_", n)])

res = []
for parte, items in (("valoracion", VPA), ("preinduccion", REEV)):
    for el in items:
        k = el[0]
        if k == "section":
            res.append({"t": "section", "title": el[1], "src": el[2], "parte": parte})
        elif k == "row":
            fields = []
            for kind, lab, w, extra in el[1]:
                if kind == "text":
                    fields.append({"k": "text", "label": lab, "w": w, "name": next(names)})
                elif kind == "area":
                    fields.append({"k": "area", "label": lab, "w": w, "lines": extra, "name": next(names)})
                else:
                    fields.append({"k": "checks", "label": lab, "w": w, "opts": [{"label": o, "name": next(names)} for o in extra]})
            res.append({"t": "row", "fields": fields})
        elif k == "table":
            _, name, heads, weights, nrows = el
            res.append({"t": "table", "id": name, "heads": heads, "w": weights,
                        "rows": [[next(names) for _ in heads] for _ in range(nrows)]})
        elif k == "sign":
            # Compact.sign: nombre, cédula profesional, cédula de especialidad, fecha y hora, firma
            res.append({"t": "sign", "titles": el[1], "names": [next(names) for _ in range(5)]})
        else:
            raise SystemExit(f"elemento no previsto: {k}")
assert next(names, None) is None, "sobran campos"

campos_pdf = set(PdfReader(pdf).get_fields())
usados = [n for e in res for n in (
    [f["name"] for f in e.get("fields", []) if "name" in f] + [o["name"] for f in e.get("fields", []) for o in f.get("opts", [])]
    + [c for r in e.get("rows", []) for c in r] + e.get("names", []))]
falta = [n for n in usados if n not in campos_pdf]
assert not falta, falta
json.dump(res, open(salida, "w"), ensure_ascii=False, indent=1)
print("elementos", len(res), "campos", len(usados), "de", len(campos_pdf), "en el PDF (el resto: encabezado de continuación)")
