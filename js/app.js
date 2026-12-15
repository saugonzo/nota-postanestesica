/* Formulario de nota postanestésica: dibuja los campos desde SPEC (exportado del generador del PDF),
 * calcula IMC, torniquete y totales de escalas, actualiza la narrativa y llena el PDF original.
 * Todo ocurre en el navegador: nada se envía a ningún servidor ni se guarda en el equipo. */
(function () {
  "use strict";
  const SPEC = window.SPEC;
  const form = document.getElementById("nota");
  const CAMPOS = [];                 // nombres de campo en orden
  const TIPO = {};                   // nombre → "text" | "area" | "check" | "select"
  window.CAMPOS = CAMPOS;

  // Grupos de casillas que solo admiten una opción (se comportan como opción única).
  const EXCLUSIVOS = ["ssedacion_complementaria_del__profundidad_maxima_asa_", "s1_sexo_", "s2_tipo_", "s2_atencion_", "s2_isquemia_por_torniquete_", "s3_o2_suplementario_sin_anestes_",
    "s4_hubo_cambio_de_tecnica_", "s4a_ventilacion_con_mascarilla_h_", "s4a_cormack_lehane_", "s4a_via_aerea_dificil_", "s4a_proteccion_ocular_y_de_punto_",
    "s4a_lesion_dental_o_de_mucosa_", "s4b_posicion_", "s4b_paciente_durante_la_puncion_", "s4b_abordaje_", "s4b_cateter_epidural_",
    "s4c_guia_", "s4c_paciente_durante_el_bloqueo_", "s4d_profundidad_maxima_asa_", "s7_sangrado_concordado_con_ciru_", "s8_reversion_farmacologica_",
    "s9_via_aerea_ventilacion_", "s9_nausea_vomito_", "s9_pasa_a_", "s9_traslado_acompanado_por_anes_", "s12_tamizaje_de_delirium_65_anos_",
    "s12_via_aerea_dificil_alerta_esc_", "s12_bloqueo_motor_o_sensitivo_re_", "s12_destino_", "s13_complicaciones_o_quejas_rela_",
    "s13_cefalea_postpuncion_", "s13_remision_completa_del_bloque_"];
  // En estos grupos "Ninguno" excluye a las demás opciones.
  const NINGUNO = ["ssedacion_complementaria_del__via_aerea_ninguno", "s4b_eventos_ninguno", "s4c_eventos_ninguno", "s4d_via_aerea_ninguno", "s5_incidentes_accidentes_ninguno"];

  // Subsecciones que se abren solas al marcar la técnica.
  const ABRE = {
    "4A": ["s4_general_balanceada", "s4_general_endovenosa_total_tiva", "s4_general_inhalatoria", "s4_otras_combinada_general_regional", "s4d_profundidad_maxima_asa_anestesia_general_llene_4a"],
    "4B": ["s4_regional_neuroaxial_subaracnoidea", "s4_regional_neuroaxial_epidural", "s4_regional_neuroaxial_combinada_subaracnoidea_epid", "s4_regional_neuroaxial_caudal"],
    "4C": ["s4_otras_bloqueo_de_nervio_periferico"],
    "4D": ["s4_otras_cuidados_anestesicos_monitor"],
    "SED": ["s4b_paciente_durante_la_puncion_sedacion_leve", "s4c_paciente_durante_el_bloqueo_sedacion_leve"],
    "Paro": ["s5_incidentes_accidentes_paro_cardiorrespiratorio"],
  };

  // ---------------------------------------------------------------- dibujo
  const el = (tag, attrs, ...kids) => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k === "class") e.className = v; else if (k === "text") e.textContent = v; else e.setAttribute(k, v);
    }
    kids.flat().forEach((k) => k != null && e.append(k));
    return e;
  };
  const reg = (name, tipo) => { CAMPOS.push(name); TIPO[name] = tipo; };

  let secBody = null, subBody = null;
  const dest = () => subBody || secBody;
  const subs = {};

  SPEC.forEach((it) => {
    if (it.t === "section") {
      const d = el("details", { class: "sec", open: "" });
      d.append(el("summary", {}, el("span", { class: "st", text: it.title }), el("span", { class: "src", text: it.src })));
      secBody = el("div", { class: "body" });
      d.append(secBody); form.append(d); subBody = null;
      return;
    }
    if (it.t === "sub") {
      const key = it.key || (it.title.match(/^(\d[A-D])\./) || [, it.title.startsWith("Paro") ? "Paro" : it.title])[1];
      const d = el("details", { class: "sub" });
      d.append(el("summary", { text: it.title }));
      subBody = el("div", { class: "body" });
      d.append(subBody); secBody.append(d); subs[key] = d;
      // Ayuda solo en la página: la sedación que acompaña a un bloqueo tiene su propio apartado.
      if (key === "4B" || key === "4C") {
        const a = el("p", { class: "nota guia" }, "Si el bloqueo se acompañó de sedación, anote fármacos, dosis y profundidad en ");
        const b = el("button", { type: "button", class: "enlace", text: "Sedación complementaria" });
        b.addEventListener("click", () => { subs.SED.open = true; subs.SED.scrollIntoView({ behavior: "smooth", block: "start" }); });
        a.append(b, ".");
        subBody.append(a);
      }
      return;
    }
    if (it.t === "note") { dest().append(el("p", { class: "nota", text: it.text })); return; }
    if (it.t === "row") {
      const row = el("div", { class: "row" });
      it.fields.forEach((f) => {
        const box = el("div", { class: "f f-" + f.k });
        box.style.flexGrow = f.k === "checks" ? f.w * 1.2 : f.w;
        box.style.flexBasis = Math.max(90, f.w * 70) + "px";
        if (f.k === "checks") {
          if (f.label) box.append(el("div", { class: "lab", text: f.label }));
          const g = el("div", { class: "opts" });
          f.opts.forEach((o) => {
            const id = o.name;
            reg(id, "check");
            g.append(el("label", { class: "opt" }, el("input", { type: "checkbox", id, name: id }), " " + o.label));
          });
          box.append(g);
        } else {
          reg(f.name, f.k === "area" ? "area" : "text");
          box.append(el("label", { class: "lab", for: f.name, text: f.label }));
          box.append(f.k === "area" ? el("textarea", { id: f.name, name: f.name, rows: String(Math.max(2, f.lines)) })
            : el("input", { type: "text", id: f.name, name: f.name, autocomplete: "off" }));
        }
        row.append(box);
      });
      dest().append(row);
      return;
    }
    if (it.t === "table") {
      const wrap = el("div", { class: "tw" });
      const tb = el("table", { class: "tabla" });
      const tot = it.w.reduce((a, b) => a + b, 0);
      tb.append(el("thead", {}, el("tr", {}, it.heads.map((h, i) => el("th", { style: `width:${(100 * it.w[i] / tot).toFixed(1)}%`, text: h })))));
      const body = el("tbody");
      it.rows.forEach((r) => body.append(el("tr", {}, r.map((n, i) => { reg(n, "text"); return el("td", {}, el("input", { type: "text", id: n, name: n, "aria-label": it.heads[i], autocomplete: "off" })); }))));
      tb.append(body); wrap.append(tb); dest().append(wrap);
      return;
    }
    if (it.t === "score") {
      const wrap = el("div", { class: "tw" });
      wrap.append(el("div", { class: "stitle", text: it.title }));
      const tb = el("table", { class: "tabla score" });
      tb.append(el("thead", {}, el("tr", {}, el("th", { text: "Rubro" }), el("th", { text: "Criterios" }), it.cols.map((c) => el("th", { class: "num", text: c })))));
      const body = el("tbody");
      it.items.forEach((x, i) => {
        body.append(el("tr", {}, el("td", { class: "rub", text: x.item }), el("td", { class: "crit", text: x.crit }),
          it.cells[i].map((n) => {
            reg(n, "select");
            const s = el("select", { id: n, name: n, "aria-label": x.item }, el("option", { value: "", text: "" }));
            for (let v = 0; v <= it.max; v++) s.append(el("option", { value: String(v), text: String(v) }));
            s.dataset.score = it.id;
            return el("td", { class: "num" }, s);
          })));
      });
      if (it.totals.length) {
        body.append(el("tr", { class: "tot" }, el("td", { class: "rub", text: "TOTAL" }), el("td", { class: "crit", text: "Se calcula automáticamente" }),
          it.totals.map((n) => { reg(n, "text"); return el("td", { class: "num" }, el("input", { type: "text", id: n, name: n, readonly: "", tabindex: "-1" })); })));
      }
      tb.append(body); wrap.append(tb);
      wrap.append(el("p", { class: "nota", text: it.note }));
      dest().append(wrap);
      it._totals = it.totals; it._cells = it.cells;
      return;
    }
    if (it.t === "sign") {
      const [nom, cp, ce, fh] = it.names;
      [nom, cp, ce, fh].forEach((n) => reg(n, "text"));
      const box = el("div", { class: "firma" }, el("div", { class: "stitle", text: it.titles[0] }),
        el("div", { class: "row" },
          el("div", { class: "f", style: "flex:3 1 220px" }, el("label", { class: "lab", for: nom, text: "Nombre completo" }), el("input", { type: "text", id: nom, name: nom })),
          el("div", { class: "f", style: "flex:1 1 120px" }, el("label", { class: "lab", for: cp, text: "Cédula profesional" }), el("input", { type: "text", id: cp, name: cp })),
          el("div", { class: "f", style: "flex:1 1 120px" }, el("label", { class: "lab", for: ce, text: "Cédula de especialidad" }), el("input", { type: "text", id: ce, name: ce })),
          el("div", { class: "f", style: "flex:1 1 120px" }, el("label", { class: "lab", for: fh, text: "Fecha y hora" }), el("input", { type: "text", id: fh, name: fh }))),
        el("p", { class: "nota", text: "La firma autógrafa se pone sobre la nota impresa (o firma electrónica si su hospital la tiene)." }));
      dest().append(box);
    }
  });

  // ---------------------------------------------------------------- valores
  const $ = (n) => document.getElementById(n);
  function g(n) {
    const e = $(n);
    if (!e) return "";
    return TIPO[n] === "check" ? e.checked : e.value;
  }
  function set(n, v) {
    const e = $(n);
    if (!e) return;
    if (TIPO[n] === "check") e.checked = !!v; else e.value = v == null ? "" : v;
  }

  // ---------------------------------------------------------------- reglas de casillas
  form.addEventListener("change", (ev) => {
    const e = ev.target;
    if (e.type !== "checkbox") return;
    const n = e.name;
    if (e.checked) {
      const base = EXCLUSIVOS.find((p) => n.startsWith(p));
      if (base) {
        CAMPOS.filter((x) => x !== n && x.startsWith(base) && TIPO[x] === "check").forEach((x) => { $(x).checked = false; });
      }
      // ASA: la "E" (urgencia) se combina con I–VI
      if (n.startsWith("s2_estado_fisico_asa_") && n !== "s2_estado_fisico_asa_e")
        CAMPOS.filter((x) => x.startsWith("s2_estado_fisico_asa_") && x !== n && x !== "s2_estado_fisico_asa_e").forEach((x) => { $(x).checked = false; });
      const ning = NINGUNO.find((x) => x.slice(0, x.lastIndexOf("_ninguno")) === n.slice(0, x.lastIndexOf("_ninguno")));
      if (ning) {
        const base = ning.slice(0, ning.lastIndexOf("_ninguno") + 1);
        if (n === ning) CAMPOS.filter((x) => x !== n && x.startsWith(base) && TIPO[x] === "check").forEach((x) => { $(x).checked = false; });
        else if (n.startsWith(base)) $(ning).checked = false;
      }
      for (const [k, lista] of Object.entries(ABRE)) if (lista.includes(n) && subs[k]) subs[k].open = true;
    }
  });

  // ---------------------------------------------------------------- cálculos automáticos
  const auto = new Set(["s1_imc", "s2_total_min", "s7_balance_ml"]);
  ["s1_imc", "s2_total_min", "s7_balance_ml"].forEach((n) => $(n).addEventListener("input", () => auto.delete(n)));
  const num = (s) => { const m = String(s || "").replace(",", ".").match(/-?\d+(\.\d+)?/); return m ? parseFloat(m[0]) : NaN; };
  const minutos = (s) => { const m = String(s || "").match(/(\d{1,2})\s*[:.h]\s*(\d{2})/); return m ? (+m[1]) * 60 + (+m[2]) : NaN; };
  function calcular() {
    const p = num(g("s1_peso_kg")), tcm = num(g("s1_talla_cm"));
    if (auto.has("s1_imc")) set("s1_imc", p > 0 && tcm > 0 ? (p / Math.pow(tcm / 100, 2)).toFixed(1) : "");
    const a = minutos(g("s2_hora_de_inflado")), b = minutos(g("s2_hora_de_desinflado"));
    if (auto.has("s2_total_min")) set("s2_total_min", !isNaN(a) && !isNaN(b) ? String((b - a + 1440) % 1440) : "");
    const ti = num(g("s7_total_ingresos_ml")), te = num(g("s7_total_egresos_ml"));
    if (auto.has("s7_balance_ml")) { const bal = ti - te; set("s7_balance_ml", !isNaN(bal) ? (bal > 0 ? "+" : bal < 0 ? "−" : "") + Math.abs(bal) : ""); }
    SPEC.filter((x) => x.t === "score" && x.totals.length).forEach((sc) => {
      sc.totals.forEach((tn, ci) => {
        let s = 0, k = 0;
        sc.cells.forEach((r) => { const v = g(r[ci]); if (v !== "") { s += +v; k++; } });
        set(tn, k ? (k === sc.cells.length ? String(s) : s + " (incompleto)") : "");
      });
    });
  }

  // ---------------------------------------------------------------- narrativa
  const salida = document.getElementById("narrativa");
  function pintar() {
    calcular();
    const bloques = window.Narrativa.narrar(g);
    salida.innerHTML = "";
    if (!bloques.length) {
      salida.append(el("p", { class: "vacio", text: "La narrativa aparecerá aquí conforme llene el formulario. Solo se incluye lo que usted capture." }));
      return;
    }
    bloques.forEach((b) => {
      const sec = el("section", { class: "nb" }, el("h3", { text: b.titulo }));
      b.parrafos.forEach((p) => {
        if (p.lista) {
          sec.append(el("p", {}, el("strong", { text: p.etiqueta + ":" })));
          sec.append(el("ol", { class: "ind" }, p.lista.map((x) => el("li", { text: x }))));
        } else {
          const par = el("p", {});
          if (p.etiqueta) par.append(el("strong", { text: p.etiqueta + ": " }));
          par.append(p.texto);
          sec.append(par);
          if (p.firma) sec.append(el("div", { class: "linea-firma", text: "Firma" }));
        }
      });
      salida.append(sec);
    });
  }
  let pend = null;
  form.addEventListener("input", () => { clearTimeout(pend); pend = setTimeout(pintar, 120); });
  form.addEventListener("change", () => { clearTimeout(pend); pend = setTimeout(pintar, 30); });

  // ---------------------------------------------------------------- acciones
  const aviso = (msg) => { const a = document.getElementById("aviso"); a.textContent = msg; a.classList.add("on"); clearTimeout(aviso.t); aviso.t = setTimeout(() => a.classList.remove("on"), 2600); };
  const texto = () => window.Narrativa.aTexto(window.Narrativa.narrar(g));

  document.getElementById("btnCopiar").addEventListener("click", async () => {
    const tx = texto();
    if (!tx) return aviso("No hay nada que copiar todavía.");
    try { await navigator.clipboard.writeText(tx); aviso("Narrativa copiada."); }
    catch (e) {
      const ta = el("textarea", {}); ta.value = tx; document.body.append(ta); ta.select(); document.execCommand("copy"); ta.remove(); aviso("Narrativa copiada.");
    }
  });
  document.getElementById("btnImprimir").addEventListener("click", () => { pintar(); window.print(); });
  document.getElementById("btnLimpiar").addEventListener("click", () => {
    if (!confirm("¿Borrar todos los datos capturados?")) return;
    form.reset(); auto.clear(); ["s1_imc", "s2_total_min", "s7_balance_ml"].forEach((n) => auto.add(n)); pintar(); window.scrollTo(0, 0);
  });

  // Borrador en archivo (queda en el equipo de quien lo descarga; la página no guarda nada)
  const nombreArchivo = (ext, base) => {
    const p = (g("s1_nombre_completo_del_paciente") || "").trim().split(/\s+/).slice(0, 2).join("_").normalize("NFD").replace(/[^\w]/g, "");
    const f = new Date(); const d = f.getFullYear() + String(f.getMonth() + 1).padStart(2, "0") + String(f.getDate()).padStart(2, "0");
    return `${base}${p ? "_" + p : ""}_${d}.${ext}`;
  };
  const bajar = (blob, nombre) => { const a = el("a", { href: URL.createObjectURL(blob), download: nombre }); document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500); };
  document.getElementById("btnGuardar").addEventListener("click", () => {
    const datos = {}; CAMPOS.forEach((n) => { const v = g(n); if (v !== "" && v !== false) datos[n] = v; });
    bajar(new Blob([JSON.stringify({ formato: "nota-postanestesica", version: 1, datos }, null, 1)], { type: "application/json" }), nombreArchivo("json", "Borrador_nota"));
  });
  document.getElementById("archivo").addEventListener("change", async (ev) => {
    const f = ev.target.files[0]; if (!f) return;
    try {
      const j = JSON.parse(await f.text());
      form.reset(); auto.clear();
      Object.entries(j.datos || {}).forEach(([n, v]) => set(n, v));
      ["s1_imc", "s2_total_min", "s7_balance_ml"].forEach((n) => { if (!g(n)) auto.add(n); });
      Object.entries(ABRE).forEach(([k, l]) => { if (l.some((n) => g(n) === true) && subs[k]) subs[k].open = true; });
      [["4A", "s4a_"], ["4B", "s4b_"], ["4C", "s4c_"], ["4D", "s4d_"], ["SED", "ssedacion_complementaria_del__"]].forEach(([k, pre]) => { if (CAMPOS.some((n) => n.startsWith(pre) && g(n) && g(n) !== "")) subs[k].open = true; });
      pintar(); aviso("Borrador abierto.");
    } catch (e) { aviso("No se pudo leer el archivo."); }
    ev.target.value = "";
  });

  // Exportar narrativa como Word (.doc con HTML, abre en Word y LibreOffice)
  document.getElementById("btnWord").addEventListener("click", () => {
    pintar();
    const html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8">
<style>body{font-family:Arial;font-size:10pt} h3{font-size:11pt;margin:12pt 0 6pt} p{margin:0 0 6pt;text-align:justify} .linea-firma{margin-top:30pt;border-top:1px solid #000;width:60%;text-align:center;font-size:8pt}</style></head><body>${salida.innerHTML}</body></html>`;
    bajar(new Blob(["﻿", html], { type: "application/msword" }), nombreArchivo("doc", "Nota_postanestesica_narrativa"));
  });

  // Llenar el PDF rellenable original
  const WINANSI = { "≥": ">=", "≤": "<=", "−": "-", "–": "-", "—": "-", "₂": "2", "²": "2", "×": "x", "→": "->", "µ": "µ", " ": " " };
  const limpio = (s) => String(s).replace(/[^\x00-\xff€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ]/g, (ch) => WINANSI[ch] ?? "?").replace(/[–—]/g, "-");
  document.getElementById("btnPDF").addEventListener("click", async () => {
    const b = document.getElementById("btnPDF");
    b.disabled = true; const t0 = b.textContent; b.textContent = "Generando PDF…";
    try {
      calcular();
      const { PDFDocument, StandardFonts } = window.PDFLib;
      const bytes = await (await fetch("Nota_postanestesica_rellenable.pdf")).arrayBuffer();
      const pdf = await PDFDocument.load(bytes);
      const f = pdf.getForm();
      const helv = await pdf.embedFont(StandardFonts.Helvetica);
      // Letra de 7 pt como en el formato (sin esto, los recuadros de varios renglones salen con letra enorme)
      const txt = (n, v) => { const tf = f.getTextField(n); tf.acroField.setDefaultAppearance("/Helv 7 Tf 0 g"); tf.setText(limpio(v)); };
      const pon = (n, v) => {
        try {
          if (TIPO[n] === "check") { if (v) f.getCheckBox(n).check(); return; }
          if (v === "") return;
          if (TIPO[n] === "select") { f.getDropdown(n).select(String(v)); return; }
          txt(n, v);
        } catch (e) { console.warn("Campo no llenado", n, e.message); }
      };
      CAMPOS.filter((n) => !n.startsWith("web_")).forEach((n) => pon(n, g(n)));
      // Identificación en las hojas de continuación (NOM-004 5.9)
      for (let p = 2; p <= 9; p++) {
        try { txt(`p${p}_nombre_del_paciente`, g("s1_nombre_completo_del_paciente")); } catch (e) { continue; }
        try { txt(`p${p}_no_de_expediente`, g("s1_no_de_expediente")); txt(`p${p}_fecha`, g("s1_fecha_dd_mm_aaaa")); } catch (e) { /* sin campo */ }
      }
      f.updateFieldAppearances(helv);
      const out = await pdf.save({ updateFieldAppearances: false });
      bajar(new Blob([out], { type: "application/pdf" }), nombreArchivo("pdf", "Nota_postanestesica"));
      aviso("PDF llenado descargado.");
    } catch (e) {
      console.error(e); aviso("No se pudo generar el PDF: " + e.message);
    } finally { b.disabled = false; b.textContent = t0; }
  });

  window.addEventListener("beforeunload", (ev) => {
    if (CAMPOS.some((n) => g(n) !== "" && g(n) !== false && !auto.has(n))) { ev.preventDefault(); ev.returnValue = ""; }
  });

  // Fecha y hora de hoy como sugerencia
  const hoy = new Date();
  set("s1_fecha_dd_mm_aaaa", String(hoy.getDate()).padStart(2, "0") + "/" + String(hoy.getMonth() + 1).padStart(2, "0") + "/" + hoy.getFullYear());
  auto.add("s1_fecha_dd_mm_aaaa");
  $("s1_fecha_dd_mm_aaaa").addEventListener("input", () => auto.delete("s1_fecha_dd_mm_aaaa"));
  // Datos que llegan de la valoración preanestésica (solo en esta pestaña; se borran al leerlos)
  try {
    const paso = sessionStorage.getItem("pasoValoracion");
    if (paso) {
      sessionStorage.removeItem("pasoValoracion");
      Object.entries(JSON.parse(paso)).forEach(([n, v]) => { if (CAMPOS.includes(n)) set(n, v); });
      setTimeout(() => aviso("Se trajeron los datos de la valoración preanestésica. Revíselos, sobre todo la cirugía realizada."), 300);
    }
  } catch (e) { /* sin datos */ }
  pintar();
  window._nota = { g, set, CAMPOS, TIPO, pintar };
})();
