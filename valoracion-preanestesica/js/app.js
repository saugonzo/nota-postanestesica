/* Formulario de valoración preanestésica: dibuja los campos desde SPEC (exportado del generador del PDF),
 * calcula el IMC, actualiza la narrativa y llena el PDF original.
 * Todo ocurre en el navegador: nada se envía a ningún servidor ni se guarda en el equipo. */
(function () {
  "use strict";
  const SPEC = window.SPEC;
  const form = document.getElementById("nota");
  const CAMPOS = [];                 // nombres de campo en orden
  const TIPO = {};                   // nombre → "text" | "area" | "check"
  window.CAMPOS = CAMPOS;

  // Grupos de casillas que solo admiten una opción.
  const EXCLUSIVOS = ["s1_sexo_", "s1_valoracion_", "s1_informante_", "s2_tipo_", "s2_atencion_", "s2_riesgo_del_procedimiento_mor_",
    "s3_familiares_hipertermia_malig_", "s3_tabaquismo_", "s3_alcohol_", "s3_cannabis_", "s3_otras_sustancias_", "s3_posibilidad_de_embarazo_",
    "s6_mallampati_modificado_", "s6_mordida_del_labio_superior_", "s6_extension_cervical_", "s6_protrusion_mandibular_", "s6_via_aerea_dificil_prevista_",
    "s8_capacidad_funcional_", "s8_cognicion_basal_mini_cog_65__", "s8_condicion_no_optimizada_", "s8_decision_", "s9_profundidad_planeada_asa_",
    "s9_componentes_sanguineos_", "s9_acepta_transfusion_", "s11_otorga_", "s11_interprete_", "s11_voluntad_anticipada_o_indica_",
    "s13_lugar_", "s13_sintomas_digestivos_glp_1_", "s13_estado_fisico_asa_cambia_"];
  // En estos grupos "Ninguno" (o equivalente) excluye a las demás opciones.
  const NINGUNO = ["s3_anestesias_previas_ninguna", "s3_comorbilidades_ninguna", "s3_dispositivos_implantados_ninguno", "s4_de_alto_riesgo_perioperatori_ninguno",
    "s6_riesgo_de_broncoaspiracion_no_identificado", "s9_monitoreo_y_accesos_adiciona_ninguno"];
  const ASA = "s8_estado_fisico_asa_";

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

  let secBody = null, parte = null;
  SPEC.forEach((it) => {
    if (it.t === "section") {
      if (it.parte !== parte) {
        parte = it.parte;
        if (parte === "preinduccion") form.append(el("h2", { class: "parte", text: "Antes de iniciar la anestesia (se llena el día del procedimiento)" }));
      }
      const d = el("details", { class: "sec", open: "" });
      d.append(el("summary", {}, el("span", { class: "st", text: it.title }), el("span", { class: "src", text: it.src })));
      secBody = el("div", { class: "body" });
      d.append(secBody); form.append(d);
      return;
    }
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
            reg(o.name, "check");
            g.append(el("label", { class: "opt" }, el("input", { type: "checkbox", id: o.name, name: o.name }), " " + o.label));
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
      secBody.append(row);
      return;
    }
    if (it.t === "table") {
      const wrap = el("div", { class: "tw" });
      const tb = el("table", { class: "tabla" });
      const tot = it.w.reduce((a, b) => a + b, 0);
      tb.append(el("thead", {}, el("tr", {}, it.heads.map((h, i) => el("th", { style: `width:${(100 * it.w[i] / tot).toFixed(1)}%`, text: h })))));
      const body = el("tbody");
      it.rows.forEach((r) => body.append(el("tr", {}, r.map((n, i) => { reg(n, "text"); return el("td", {}, el("input", { type: "text", id: n, name: n, "aria-label": it.heads[i], autocomplete: "off" })); }))));
      tb.append(body); wrap.append(tb); secBody.append(wrap);
      return;
    }
    if (it.t === "sign") {
      // El quinto campo del PDF ("Firma") se deja en blanco para la firma autógrafa.
      const [nom, cp, ce, fh] = it.names;
      [nom, cp, ce, fh].forEach((n) => reg(n, "text"));
      secBody.append(el("div", { class: "firma" }, el("div", { class: "stitle", text: it.titles[0] }),
        el("div", { class: "row" },
          el("div", { class: "f", style: "flex:3 1 220px" }, el("label", { class: "lab", for: nom, text: "Nombre completo" }), el("input", { type: "text", id: nom, name: nom })),
          el("div", { class: "f", style: "flex:1 1 120px" }, el("label", { class: "lab", for: cp, text: "Cédula profesional" }), el("input", { type: "text", id: cp, name: cp })),
          el("div", { class: "f", style: "flex:1 1 120px" }, el("label", { class: "lab", for: ce, text: "Cédula de especialidad" }), el("input", { type: "text", id: ce, name: ce })),
          el("div", { class: "f", style: "flex:1 1 120px" }, el("label", { class: "lab", for: fh, text: "Fecha y hora" }), el("input", { type: "text", id: fh, name: fh }))),
        el("p", { class: "nota", text: "La firma autógrafa se pone sobre la nota impresa (o firma electrónica si su hospital la tiene)." })));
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
    if (e.type !== "checkbox" || !e.checked) return;
    const n = e.name;
    const base = EXCLUSIVOS.find((p) => n.startsWith(p));
    if (base) CAMPOS.filter((x) => x !== n && x.startsWith(base) && TIPO[x] === "check").forEach((x) => { $(x).checked = false; });
    // ASA: la "E" (urgencia) se combina con I–VI
    if (n.startsWith(ASA) && n !== ASA + "e")
      CAMPOS.filter((x) => x.startsWith(ASA) && x !== n && x !== ASA + "e").forEach((x) => { $(x).checked = false; });
    NINGUNO.forEach((ning) => {
      const pre = ning.slice(0, ning.lastIndexOf("_") + 1);
      const grupo = ning.startsWith("s6_riesgo_") ? "s6_riesgo_de_broncoaspiracion_" : pre;
      if (!n.startsWith(grupo)) return;
      if (n === ning) CAMPOS.filter((x) => x !== n && x.startsWith(grupo) && TIPO[x] === "check").forEach((x) => { $(x).checked = false; });
      else $(ning).checked = false;
    });
    // "Ninguna" y "Sin complicaciones" no van con complicaciones de anestesias previas
    if (n.startsWith("s3_anestesias_previas_") && !/_(ninguna|sin_complicaciones)$/.test(n)) $("s3_anestesias_previas_sin_complicaciones").checked = false;
    if (n === "s3_anestesias_previas_sin_complicaciones")
      CAMPOS.filter((x) => x.startsWith("s3_anestesias_previas_") && x !== n).forEach((x) => { $(x).checked = false; });
  });

  // ---------------------------------------------------------------- cálculos automáticos
  const auto = new Set(["s1_imc"]);
  $("s1_imc").addEventListener("input", () => auto.delete("s1_imc"));
  const num = (s) => { const m = String(s || "").replace(",", ".").match(/-?\d+(\.\d+)?/); return m ? parseFloat(m[0]) : NaN; };
  function calcular() {
    const p = num(g("s1_peso_kg")), tcm = num(g("s1_talla_cm"));
    if (auto.has("s1_imc")) set("s1_imc", p > 0 && tcm > 0 ? (p / Math.pow(tcm / 100, 2)).toFixed(1) : "");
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
    form.reset(); auto.clear(); auto.add("s1_imc"); pintar(); window.scrollTo(0, 0);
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
    bajar(new Blob([JSON.stringify({ formato: "valoracion-preanestesica", version: 1, datos }, null, 1)], { type: "application/json" }), nombreArchivo("json", "Borrador_valoracion"));
  });
  document.getElementById("archivo").addEventListener("change", async (ev) => {
    const f = ev.target.files[0]; if (!f) return;
    try {
      const j = JSON.parse(await f.text());
      if (j.formato && j.formato !== "valoracion-preanestesica") throw new Error("otro formato");
      form.reset(); auto.clear();
      Object.entries(j.datos || {}).forEach(([n, v]) => set(n, v));
      if (!g("s1_imc")) auto.add("s1_imc");
      pintar(); aviso("Borrador abierto.");
    } catch (e) { aviso("No se pudo leer el archivo (¿es un borrador de valoración preanestésica?)."); }
    ev.target.value = "";
  });

  // Exportar narrativa como Word (.doc con HTML, abre en Word y LibreOffice)
  document.getElementById("btnWord").addEventListener("click", () => {
    pintar();
    const html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8">
<style>body{font-family:Arial;font-size:10pt} h3{font-size:11pt;margin:12pt 0 6pt} p{margin:0 0 6pt;text-align:justify} .linea-firma{margin-top:30pt;border-top:1px solid #000;width:60%;text-align:center;font-size:8pt}</style></head><body>${salida.innerHTML}</body></html>`;
    bajar(new Blob(["﻿", html], { type: "application/msword" }), nombreArchivo("doc", "Valoracion_preanestesica_narrativa"));
  });

  // Llenar el PDF rellenable original
  const WINANSI = { "≥": ">=", "≤": "<=", "−": "-", "–": "-", "—": "-", "₂": "2", "²": "2", "³": "3", "×": "x", "→": "->" };
  const limpio = (s) => String(s).replace(/[^\x00-\xff€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ]/g, (ch) => WINANSI[ch] ?? "?").replace(/[–—]/g, "-");
  document.getElementById("btnPDF").addEventListener("click", async () => {
    const b = document.getElementById("btnPDF");
    b.disabled = true; const t0 = b.textContent; b.textContent = "Generando PDF…";
    try {
      calcular();
      const { PDFDocument, StandardFonts } = window.PDFLib;
      const bytes = await (await fetch("Valoracion_preanestesica_rellenable.pdf")).arrayBuffer();
      const pdf = await PDFDocument.load(bytes);
      const f = pdf.getForm();
      const helv = await pdf.embedFont(StandardFonts.Helvetica);
      CAMPOS.forEach((n) => {
        const v = g(n);
        try {
          if (TIPO[n] === "check") { if (v) f.getCheckBox(n).check(); return; }
          if (v !== "") { const tf = f.getTextField(n); tf.acroField.setDefaultAppearance("/Helv 7 Tf 0 g"); tf.setText(limpio(v)); }
        } catch (e) { console.warn("Campo no llenado", n, e.message); }
      });
      // Identificación en las hojas de continuación (NOM-004 5.9; AESP 1)
      for (let p = 2; p <= 6; p++) {
        [["nombre_completo_del_paciente", "s1_nombre_completo_del_paciente"], ["fecha_de_nacimiento", "s1_fecha_de_nacimiento"],
          ["no_de_expediente", "s1_no_de_expediente"], ["fecha", "s1_fecha_dd_mm_aaaa"]].forEach(([k, src]) => {
          try { if (g(src)) { const tf = f.getTextField(`p${p}_${k}`); tf.acroField.setDefaultAppearance("/Helv 7 Tf 0 g"); tf.setText(limpio(g(src))); } } catch (e) { /* sin esa hoja */ }
        });
      }
      f.updateFieldAppearances(helv);
      const out = await pdf.save({ updateFieldAppearances: false });
      bajar(new Blob([out], { type: "application/pdf" }), nombreArchivo("pdf", "Valoracion_preanestesica"));
      aviso("PDF llenado descargado.");
    } catch (e) {
      console.error(e); aviso("No se pudo generar el PDF: " + e.message);
    } finally { b.disabled = false; b.textContent = t0; }
  });

  // Pasar a la nota postanestésica: los datos que se repiten viajan solo a la pestaña nueva
  // (sessionStorage se copia a la pestaña que abre window.open y se borra al cerrarla; nada va a un servidor).
  document.getElementById("btnPasar").addEventListener("click", () => {
    calcular();
    const d = {};
    const pasa = (de, a) => { const v = g(de); if (v !== "" && v !== false) d[a || de] = v; };
    ["s1_unidad_medica_hospital", "s1_nombre_completo_del_paciente", "s1_no_de_expediente", "s1_fecha_de_nacimiento", "s1_edad",
      "s1_sexo_mujer", "s1_sexo_hombre", "s1_peso_kg", "s1_talla_cm", "s2_diagnostico_preoperatorio", "s2_cirujano_responsable",
      "s2_posicion_quirurgica", "s2_tipo_programada", "s2_tipo_urgencia", "s2_atencion_hospitalizacion", "s2_atencion_ambulatoria"].forEach((n) => pasa(n));
    pasa("s1_cama_si_aplica", "s1_cama");
    pasa("s3_alergias_agente_y_tipo_de_re", "s1_alergias");
    pasa("s2_cirugia_procedimiento_propue", "s2_cirugia_procedimiento_realiz");
    // ASA de la valoración, salvo que haya cambiado en la valoración preinducción (se anota a mano)
    if (!g("s13_estado_fisico_asa_cambia_si")) ["i", "ii", "iii", "iv", "v", "vi", "e"].forEach((k) => pasa("s8_estado_fisico_asa_" + k, "s2_estado_fisico_asa_" + k));
    pasa("s13_ayuno_real_solidos_h", "s2_ayuno_h");
    pasa("firma_anestesiolog_nombre_completo_2", "s2_anestesiologo_s_responsable_");
    if (Object.keys(d).length) d.s2_documentos_integrados_al_exp_valoracion_preanestesica = true;
    if (g("s11_evento_consentimiento_informado_esp")) d.s2_documentos_integrados_al_exp_consentimiento_informado_esp = true;
    if (!d.s1_nombre_completo_del_paciente) return aviso("Anote al menos el nombre del paciente antes de pasar a la nota postanestésica.");
    try { sessionStorage.setItem("pasoValoracion", JSON.stringify(d)); } catch (e) { return aviso("El navegador no permitió pasar los datos."); }
    const w = window.open("../", "_blank");
    setTimeout(() => { try { sessionStorage.removeItem("pasoValoracion"); } catch (e) { /* nada */ } }, 1500);
    if (!w) aviso("El navegador bloqueó la pestaña nueva; permita ventanas emergentes para esta página.");
  });

  window.addEventListener("beforeunload", (ev) => {
    if (CAMPOS.some((n) => g(n) !== "" && g(n) !== false && !auto.has(n))) { ev.preventDefault(); ev.returnValue = ""; }
  });

  // Fecha de hoy como sugerencia
  const hoy = new Date();
  set("s1_fecha_dd_mm_aaaa", String(hoy.getDate()).padStart(2, "0") + "/" + String(hoy.getMonth() + 1).padStart(2, "0") + "/" + hoy.getFullYear());
  auto.add("s1_fecha_dd_mm_aaaa");
  $("s1_fecha_dd_mm_aaaa").addEventListener("input", () => auto.delete("s1_fecha_dd_mm_aaaa"));
  pintar();
  window._nota = { g, set, CAMPOS, TIPO, pintar };
})();
