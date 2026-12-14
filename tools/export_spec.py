# -*- coding: utf-8 -*-
"""Exporta la especificación de la nota completa a JSON para la página web.
Ejecuta el mismo generador del PDF (make_pdf.Doc) y registra, en orden, el nombre
exacto de cada campo del PDF, para que la página pueda llenar el PDF original.
Uso: python3 export_spec.py <dir_fuentes_generador> <salida.json>"""
import json, sys, os, tempfile

src = sys.argv[1]
sys.path.insert(0, src)
import make_pdf  # noqa: E402
from spec import SPEC  # noqa: E402

log = []          # lista de (tipo, nombre, extra)


class Rec(make_pdf.Doc):
    def tf(self, name, *a, **k):
        log.append(("tf", name))
        return super().tf(name, *a, **k)

    def cb(self, name, *a, **k):
        log.append(("cb", name))
        return super().cb(name, *a, **k)

    def score(self, name, title, items, cols, note):
        orig = self.af.choice

        def ch(**k):
            log.append(("ch", k["name"]))
            return orig(**k)
        self.af.choice = ch
        try:
            return super().score(name, title, items, cols, note)
        finally:
            self.af.choice = orig

    def build(self):
        out = []
        for i, el in enumerate(SPEC):
            start = len(log)
            k = el[0]
            nxt = SPEC[i + 1] if i + 1 < len(SPEC) else None
            nh = self.row_h(nxt[1]) if nxt and nxt[0] == "row" else 40
            if k == "section":
                self.section(el[1], el[2], nh)
            elif k == "sub":
                self.sub(el[1], nh)
            elif k == "row":
                self.row(el[1])
            elif k == "note":
                self.note(el[1])
            elif k == "table":
                self.table(*el[1:])
            elif k == "score":
                self.score(*el[1:])
            elif k == "sign":
                self.sign(el[1])
            names = [n for t, n in log[start:] if not (n.startswith("p") and n[1:2].isdigit())]
            out.append((el, names))
        self.c.save()
        return out


tmp = os.path.join(tempfile.mkdtemp(), "x.pdf")
recs = Rec(tmp).build()

res = []
for el, names in recs:
    k = el[0]
    it = iter(names)
    if k == "section":
        res.append({"t": "section", "title": el[1], "src": el[2]})
    elif k == "sub":
        res.append({"t": "sub", "title": el[1]})
    elif k == "note":
        res.append({"t": "note", "text": el[1]})
    elif k == "row":
        fields = []
        for kind, lab, w, extra in el[1]:
            if kind == "text":
                fields.append({"k": "text", "label": lab, "w": w, "name": next(it)})
            elif kind == "area":
                fields.append({"k": "area", "label": lab, "w": w, "lines": extra, "name": next(it)})
            else:
                fields.append({"k": "checks", "label": lab, "w": w,
                               "opts": [{"label": o, "name": next(it)} for o in extra]})
        res.append({"t": "row", "fields": fields})
    elif k == "table":
        _, name, heads, weights, nrows = el
        rows = [[next(it) for _ in heads] for _ in range(nrows)]
        res.append({"t": "table", "id": name, "heads": heads, "w": weights, "rows": rows})
    elif k == "score":
        _, name, title, items, cols, note = el
        cells = [[next(it) for _ in cols] for _ in items]
        totals = list(it)
        res.append({"t": "score", "id": name, "title": title, "items": [{"item": a, "crit": b} for a, b in items],
                    "cols": cols, "cells": cells, "totals": totals, "max": 3 if name == "bro" else 2, "note": note})
    elif k == "sign":
        res.append({"t": "sign", "titles": el[1], "names": names})
    left = list(it) if k in ("row", "table") else []
    assert not left, (el, left)

# Apartado solo de la página (no existe en el PDF): sedación complementaria de un bloqueo.
# Según la ASA, "cuidados anestésicos monitorizados" (4D) es la técnica principal (local del médico que realiza
# el procedimiento + sedación del anestesiólogo); la sedación que acompaña a un bloqueo es complementaria.
SED = [
    {"t": "sub", "title": "Sedación complementaria del bloqueo neuroaxial o periférico (llenar si aplica)", "key": "SED", "web": True},
    {"t": "note", "text": "Apartado de la página web: se incluye en la narrativa, pero el PDF rellenable no tiene estos campos."},
    {"t": "row", "fields": [{"k": "area", "label": "Fármacos de sedación y analgesia con dosis (bolos o infusión)", "w": 1, "lines": 2, "name": "web_sed_farmacos", "web": True}]},
    {"t": "row", "fields": [
        {"k": "checks", "label": "Profundidad máxima (ASA)", "w": 3.1, "opts": [{"label": o, "name": "web_sed_profundidad_" + n, "web": True} for o, n in
                                                                           [("Mínima", "minima"), ("Moderada", "moderada"), ("Profunda", "profunda")]]},
        {"k": "checks", "label": "Vía aérea", "w": 2.9, "opts": [{"label": o, "name": "web_sed_via_aerea_" + n, "web": True} for o, n in
                                                            [("Ninguno", "ninguno"), ("Cánula oro/nasofaríngea", "canula"), ("Alto flujo", "alto_flujo"),
                                                             ("Ventilación con mascarilla", "mascarilla")]]}]},
]
i = next(k for k, e in enumerate(res) if e["t"] == "sub" and e["title"].startswith("4D."))
res[i:i] = SED

json.dump(res, open(sys.argv[2], "w"), ensure_ascii=False, indent=1)
print("elementos", len(res), "campos", sum(1 for t, n in log))
