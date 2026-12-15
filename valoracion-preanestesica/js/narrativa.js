/* Redacción narrativa de la valoración preanestésica (nota preanestésica).
 * Sigue la secuencia del formato de la unidad: identificación → procedimiento → valoración clínica
 * (antecedentes, medicamentos, exploración, vía aérea, estudios) → riesgo y pronóstico → plan anestésico →
 * indicaciones numeradas → información y consentimiento → firma. La valoración preinducción
 * (sección 13) se redacta como nota aparte.
 * Regla: solo se escribe lo que se llenó; si un campo, casilla o sección está vacío,
 * la frase o el párrafo completo se omite.
 *
 * narrar(g) recibe g(nombre) → texto ("" si está vacío) o true/false para casillas.
 * Devuelve una lista de bloques: {titulo, parrafos:[{etiqueta, texto}|{etiqueta, lista:[...]}]}.
 */
(function () {
  "use strict";

  // ---------------------------------------------------------------- utilidades
  const NUM = /^[\s\d.,\/\-–−+:]+$/;           // solo números, rangos o separadores
  function u(v, unidad) {                         // agrega la unidad si el usuario no la escribió
    v = (v || "").trim();
    if (!v) return "";
    return NUM.test(v) ? v + " " + unidad : v;
  }
  function cap(s) { s = (s || "").trim(); return s ? s.charAt(0).toUpperCase() + s.slice(1) : ""; }
  function punto(s) {
    s = (s || "").trim();
    if (!s) return "";
    s = cap(s);
    return /[.!?]$/.test(s) ? s : s + ".";
  }
  function y(lista) {                             // "a, b y c" (e ante i-/hi-)
    lista = lista.filter(Boolean);
    if (lista.length <= 1) return lista.join("");
    const ult = lista[lista.length - 1];
    const conj = /^(i|hi)(?!e)/i.test(ult.trim()) ? " e " : " y ";
    return lista.slice(0, -1).join(", ") + conj + ult;
  }
  function frases(...xs) { return xs.map(punto).filter(Boolean).join(" "); }

  function narrar(g) {
    const t = (n) => (typeof g(n) === "string" ? g(n).trim() : "");
    const c = (n) => g(n) === true;
    const pick = (pares) => pares.filter(([n]) => c(n)).map(([, txt]) => txt);
    const lleno = (n) => (typeof g(n) === "string" ? g(n).trim() !== "" : g(n) === true);
    const conPrefijo = (pref) => window.CAMPOS.filter((n) => n.startsWith(pref));
    const seccionLlena = (pref) => conPrefijo(pref).some(lleno);
    const dato = (etq, n, unidad) => (t(n) ? etq + " " + (unidad ? u(t(n), unidad) : t(n)) : "");

    const bloques = [];
    const nota = { titulo: "NOTA PREANESTÉSICA (VALORACIÓN PREANESTÉSICA)", parrafos: [] };
    const P = (texto, etiqueta) => { if (texto && texto.trim()) nota.parrafos.push({ etiqueta: etiqueta || "", texto: texto.trim() }); };

    // ------------------------------------------------------------ 1. Identificación
    const tipoVal = pick([["s1_valoracion_consulta_preanestesica", "Consulta preanestésica"], ["s1_valoracion_en_hospitalizacion", "Valoración en hospitalización"],
      ["s1_valoracion_urgencia", "Valoración de urgencia"]]);
    const cab = [tipoVal[0], [t("s1_unidad_medica_hospital"), t("s1_servicio_area")].filter(Boolean).join(", ")].filter(Boolean).join(". ");
    P(frases(cab,
      [dato("Fecha:", "s1_fecha_dd_mm_aaaa"), dato("hora de elaboración:", "s1_hora_de_elaboracion")].filter(Boolean).join(", ")));
    const ident = [];
    if (t("s1_nombre_completo_del_paciente")) ident.push("Nombre: " + t("s1_nombre_completo_del_paciente"));
    if (t("s1_fecha_de_nacimiento")) ident.push("fecha de nacimiento: " + t("s1_fecha_de_nacimiento"));
    if (t("s1_edad")) ident.push("edad: " + u(t("s1_edad"), "años"));
    const sexo = pick([["s1_sexo_mujer", "mujer"], ["s1_sexo_hombre", "hombre"]]);
    if (sexo.length) ident.push("sexo: " + sexo[0]);
    if (t("s1_no_de_expediente")) ident.push("expediente: " + t("s1_no_de_expediente"));
    if (t("s1_cama_si_aplica")) ident.push("cama: " + t("s1_cama_si_aplica"));
    if (t("s1_peso_kg")) ident.push("peso: " + u(t("s1_peso_kg"), "kg"));
    if (t("s1_talla_cm")) ident.push("talla: " + u(t("s1_talla_cm"), "cm"));
    if (t("s1_imc")) ident.push("IMC: " + u(t("s1_imc"), "kg/m²"));
    P(punto(ident.join(", ")));
    const inf = pick([["s1_informante_paciente", "paciente"], ["s1_informante_familiar_o_responsable", "familiar o responsable"],
      ["s1_informante_expediente_paciente_no_puede", "expediente clínico (el paciente no puede informar)"]]);
    const rev = pick([["s2_revisado_expediente_clinico", "expediente clínico"], ["s2_revisado_nota_preoperatoria_del_ciruj", "nota preoperatoria del cirujano"],
      ["s2_revisado_valoracion_preoperatoria_o_i", "valoración preoperatoria o interconsultas previas"]]);
    P(frases(
      inf.length || t("s1_nombre_y_parentesco_del_info") ? "Informante: " + [y(inf), t("s1_nombre_y_parentesco_del_info")].filter(Boolean).join(", ") : "",
      rev.length ? "Se revisaron: " + y(rev) : ""));

    // ------------------------------------------------------------ 2. Procedimiento
    const proc = [];
    if (t("s2_diagnostico_preoperatorio")) proc.push("Diagnóstico preoperatorio: " + t("s2_diagnostico_preoperatorio"));
    const tipoAt = pick([["s2_tipo_programada", "programada"], ["s2_tipo_urgencia", "de urgencia"],
      ["s2_atencion_hospitalizacion", "con hospitalización"], ["s2_atencion_ambulatoria", "ambulatoria"]]);
    if (t("s2_cirugia_procedimiento_propue")) proc.push("Procedimiento propuesto: " + t("s2_cirugia_procedimiento_propue") + (tipoAt.length ? " (" + tipoAt.join(", ") + ")" : ""));
    else if (tipoAt.length) proc.push("Cirugía " + tipoAt.join(", "));
    if (t("s2_cirujano_responsable")) proc.push("Cirujano responsable: " + t("s2_cirujano_responsable"));
    const det = [dato("fecha programada", "s2_fecha_programada"), dato("duración estimada", "s2_duracion_estimada_min", "min"),
      dato("posición quirúrgica", "s2_posicion_quirurgica"), dato("sangrado estimado", "s2_sangrado_estimado_ml", "ml")].filter(Boolean);
    if (det.length) proc.push(cap(det.join(", ")));
    const rp = pick([["s2_riesgo_del_procedimiento_mor_bajo_1", "bajo (< 1 %)"], ["s2_riesgo_del_procedimiento_mor_intermedio_15", "intermedio (1 a 5 %)"],
      ["s2_riesgo_del_procedimiento_mor_alto_5", "alto (> 5 %)"]]);
    if (rp.length) proc.push("Riesgo del procedimiento por mortalidad a 30 días: " + rp[0]);
    P(frases(...proc));

    // ------------------------------------------------------------ 3. Antecedentes (valoración clínica)
    const ant = [];
    if (t("s3_alergias_agente_y_tipo_de_re")) ant.push("Alergias: " + t("s3_alergias_agente_y_tipo_de_re"));
    const ap = pick([["s3_anestesias_previas_via_aerea_dificil", "vía aérea difícil"], ["s3_anestesias_previas_nvpo", "náusea y vómito postoperatorios"],
      ["s3_anestesias_previas_reaccion_alergica_perioperat", "reacción alérgica perioperatoria"], ["s3_anestesias_previas_hipertermia_maligna", "hipertermia maligna"],
      ["s3_anestesias_previas_despertar_prolongado", "despertar prolongado"], ["s3_anestesias_previas_despertar_intraoperatorio", "despertar intraoperatorio"],
      ["s3_anestesias_previas_otra_complicacion", "otra complicación"]]);
    if (c("s3_anestesias_previas_ninguna")) ant.push("Sin anestesias previas");
    else if (ap.length) ant.push("Anestesias previas con " + y(ap));
    else if (c("s3_anestesias_previas_sin_complicaciones")) ant.push("Anestesias previas sin complicaciones");
    if (t("s3_cirugias_y_anestesias_previa")) ant.push("Cirugías y anestesias previas: " + t("s3_cirugias_y_anestesias_previa"));
    const fam = pick([["s3_familiares_hipertermia_malig_no", "negados"], ["s3_familiares_hipertermia_malig_si", "positivos"], ["s3_familiares_hipertermia_malig_se_desconoce", "se desconocen"]]);
    if (fam.length) ant.push("Antecedentes familiares de hipertermia maligna o complicaciones anestésicas: " + fam[0]);
    const COM = [["hipertension_arterial", "hipertensión arterial"], ["cardiopatia_isquemica", "cardiopatía isquémica"], ["insuficiencia_cardiaca", "insuficiencia cardiaca"],
      ["arritmia", "arritmia"], ["valvulopatia", "valvulopatía"], ["enfermedad_vascular_cerebral", "enfermedad vascular cerebral"], ["diabetes", "diabetes"],
      ["enfermedad_renal_cronica", "enfermedad renal crónica"], ["hepatopatia", "hepatopatía"], ["asma", "asma"], ["epoc", "enfermedad pulmonar obstructiva crónica"],
      ["apnea_obstructiva_del_sueno", "apnea obstructiva del sueño"], ["enfermedad_tiroidea", "enfermedad tiroidea"], ["anemia", "anemia"],
      ["trastorno_de_la_coagulacion", "trastorno de la coagulación"], ["enfermedad_neurologica_o_neu", "enfermedad neurológica o neuromuscular"],
      ["reflujo_hernia_hiatal", "reflujo o hernia hiatal"], ["trastorno_psiquiatrico", "trastorno psiquiátrico"],
      ["infeccion_respiratoria_en_la", "infección respiratoria en las últimas 4 semanas"], ["otra", "otra"]].map(([k, l]) => ["s3_comorbilidades_" + k, l]);
    const com = pick(COM);
    if (com.length) ant.push("Comorbilidades: " + y(com));
    else if (c("s3_comorbilidades_ninguna")) ant.push("Niega comorbilidades");
    if (t("s3_evolucion_control_y_tratamie")) ant.push(t("s3_evolucion_control_y_tratamie"));
    const neg = [], pos = [];
    [["s3_tabaquismo_", "tabaquismo"], ["s3_alcohol_", "consumo de alcohol"], ["s3_cannabis_", "consumo de cannabis"], ["s3_otras_sustancias_", "consumo de otras sustancias"]].forEach(([p, l]) => {
      if (c(p + "no")) neg.push(l);
      else if (c(p + "actual")) pos.push("tabaquismo actual");
      else if (c(p + "exfumador")) pos.push("exfumador");
      else if (c(p + "si")) pos.push(l);
    });
    if (pos.length) ant.push(cap(y(pos)) + (t("s3_consumo_sustancia_cantidad_f") ? " (" + t("s3_consumo_sustancia_cantidad_f") + ")" : ""));
    else if (t("s3_consumo_sustancia_cantidad_f")) ant.push("Consumo: " + t("s3_consumo_sustancia_cantidad_f"));
    if (neg.length) ant.push("Niega " + y(neg));
    const dis = pick([["s3_dispositivos_implantados_marcapasos", "marcapasos"], ["s3_dispositivos_implantados_desfibrilador_implantable", "desfibrilador implantable"],
      ["s3_dispositivos_implantados_neuroestimulador", "neuroestimulador"], ["s3_dispositivos_implantados_bomba_implantable", "bomba implantable"],
      ["s3_dispositivos_implantados_protesis_dental_removible", "prótesis dental removible"], ["s3_dispositivos_implantados_otro", "otro dispositivo"]]);
    if (dis.length) ant.push("Dispositivos implantados: " + y(dis) + (t("s3_tipo_marca_y_ultima_revision") ? " (" + t("s3_tipo_marca_y_ultima_revision") + ")" : ""));
    else if (t("s3_tipo_marca_y_ultima_revision")) ant.push("Dispositivos implantados: " + t("s3_tipo_marca_y_ultima_revision"));
    else if (c("s3_dispositivos_implantados_ninguno")) ant.push("Sin dispositivos implantados");
    const emb = pick([["s3_posibilidad_de_embarazo_no_aplica", "no aplica"], ["s3_posibilidad_de_embarazo_no", "no"], ["s3_posibilidad_de_embarazo_si", "sí"],
      ["s3_posibilidad_de_embarazo_confirmado", "embarazo confirmado"]]);
    if (emb.length || t("s3_fum_semanas_de_gestacion")) ant.push("Posibilidad de embarazo: " + [emb[0], t("s3_fum_semanas_de_gestacion") && "FUM o semanas de gestación: " + t("s3_fum_semanas_de_gestacion")].filter(Boolean).join(", "));
    if (t("s3_transfusiones_previas_y_reac")) ant.push("Transfusiones previas y reacciones: " + t("s3_transfusiones_previas_y_reac"));
    if (t("s3_pediatria_si_aplica_edad_ges")) ant.push("Antecedentes pediátricos: " + t("s3_pediatria_si_aplica_edad_ges"));
    if (ant.length) nota.parrafos.push({ etiqueta: "Antecedentes", texto: frases(...ant) });

    // ------------------------------------------------------------ 4. Medicamentos
    const med = [];
    const ar = pick([["s4_de_alto_riesgo_perioperatori_anticoagulante", "anticoagulante"], ["s4_de_alto_riesgo_perioperatori_antiagregante_plaquetario", "antiagregante plaquetario"],
      ["s4_de_alto_riesgo_perioperatori_agonista_glp_1", "agonista GLP-1"], ["s4_de_alto_riesgo_perioperatori_inhibidor_sglt2", "inhibidor SGLT2"],
      ["s4_de_alto_riesgo_perioperatori_insulina_hipoglucemiantes", "insulina o hipoglucemiantes"], ["s4_de_alto_riesgo_perioperatori_ieca_ara_ii", "IECA o ARA II"],
      ["s4_de_alto_riesgo_perioperatori_corticosteroide_cronico", "corticosteroide crónico"], ["s4_de_alto_riesgo_perioperatori_antidepresivo_imao", "antidepresivo o IMAO"],
      ["s4_de_alto_riesgo_perioperatori_herbolaria_o_suplementos", "herbolaria o suplementos"]]);
    if (ar.length) med.push("Con medicamentos de alto riesgo perioperatorio: " + y(ar));
    else if (c("s4_de_alto_riesgo_perioperatori_ninguno")) med.push("Sin medicamentos de alto riesgo perioperatorio");
    const lista = [];
    for (let r = 1; r <= 6; r++) {
      const [m, d, ud, ind] = [1, 2, 3, 4].map((k) => t(`medact_r${r}_c${k}`));
      if (!(m || d || ud || ind)) continue;
      lista.push([m || "(medicamento sin nombre)", d, ud && "última dosis " + ud, ind && "indicación: " + ind].filter(Boolean).join(", "));
    }
    if (lista.length) med.push("En tratamiento con " + lista.join("; "));
    if (t("s4_antitromboticos_plan_de_susp")) med.push("Antitrombóticos: " + t("s4_antitromboticos_plan_de_susp"));
    if (t("s4_agonista_glp_1_farmaco_dosis")) med.push("Agonista GLP-1: " + t("s4_agonista_glp_1_farmaco_dosis"));
    if (med.length) P(frases(...med), "Medicamentos");

    // ------------------------------------------------------------ 5. Exploración física
    const sv = [dato("TA", "s5_ta_mmhg", "mmHg"), dato("FC", "s5_fc_lpm", "lpm"), dato("FR", "s5_fr_rpm", "rpm"),
      dato("SpO2 al aire ambiente", "s5_spo2_aire_ambiente", "%"), dato("temperatura", "s5_temp_c", "°C"),
      dato("glucemia capilar", "s5_glucemia_capilar_mg_dl_si_ap", "mg/dl"), dato("Glasgow", "s5_glasgow_o_v_m_si_aplica")].filter(Boolean);
    const ef = [];
    if (sv.length) ef.push(sv.join(", "));
    [["s5_estado_general_estado_mental", ""], ["s5_cardiovascular_ruidos_soplos", "Cardiovascular: "], ["s5_respiratorio", "Respiratorio: "],
      ["s5_columna_y_sitio_de_puncion_s", "Columna y sitio de punción: "], ["s5_accesos_venosos_calidad", "Accesos venosos: "],
      ["s5_otros_hallazgos_relevantes_p", "Otros hallazgos: "]].forEach(([n, l]) => { if (t(n)) ef.push(l + t(n)); });
    if (ef.length) P(frases(...ef), "Exploración física");

    // ------------------------------------------------------------ 6. Vía aérea y broncoaspiración
    const va = [];
    const romano = (p, ops) => pick(ops.map((o) => [p + o.toLowerCase(), o]))[0];
    const mall = romano("s6_mallampati_modificado_", ["I", "II", "III", "IV"]);
    const mord = romano("s6_mordida_del_labio_superior_", ["I", "II", "III"]);
    const med1 = [mall && "Mallampati modificado " + mall, dato("apertura oral", "s6_apertura_oral_cm", "cm"), dato("distancia tiromentoniana", "s6_tiromentoniana_cm", "cm"),
      dato("distancia esternomentoniana", "s6_esternomentoniana_cm", "cm"), mord && "mordida del labio superior clase " + mord,
      dato("circunferencia de cuello", "s6_cuello_cm_stop_bang_40", "cm")].filter(Boolean);
    const ext = pick([["s6_extension_cervical_normal", "extensión cervical normal"], ["s6_extension_cervical_limitada", "extensión cervical limitada"]]);
    const pro = pick([["s6_protrusion_mandibular_adecuada", "protrusión mandibular adecuada"], ["s6_protrusion_mandibular_limitada", "protrusión mandibular limitada"]]);
    const den = pick([["s6_denticion_completa", "dentición completa"], ["s6_denticion_piezas_flojas_o_fragiles", "piezas dentales flojas o frágiles"],
      ["s6_denticion_protesis_removible", "prótesis dental removible"], ["s6_denticion_edentulo", "edéntulo"]]);
    const m2 = med1.concat(ext, pro, den);
    if (m2.length) va.push(m2.join(", "));
    const otros = pick([["s6_otros_factores_barba", "barba"], ["s6_otros_factores_obesidad", "obesidad"], ["s6_otros_factores_embarazo", "embarazo"],
      ["s6_otros_factores_radiacion_o_cirugia_de_cuell", "radiación o cirugía de cuello"], ["s6_otros_factores_masa_o_infeccion_de_via_aere", "masa o infección de la vía aérea"],
      ["s6_otros_factores_apnea_obstructiva_del_sueno", "apnea obstructiva del sueño"], ["s6_otros_factores_via_aerea_dificil_conocida_a", "vía aérea difícil conocida (alerta previa)"]]);
    if (otros.length) va.push("Otros factores: " + y(otros));
    if (t("s6_egri_012_opcional")) va.push("EGRI: " + (NUM.test(t("s6_egri_012_opcional")) ? t("s6_egri_012_opcional") + "/12" : t("s6_egri_012_opcional")));
    const dif = pick([["s6_dificultad_prevista_en_ventilacion_con_mascarilla", "ventilación con mascarilla"], ["s6_dificultad_prevista_en_laringoscopia_intubacion", "laringoscopia o intubación"],
      ["s6_dificultad_prevista_en_supraglotico", "dispositivo supraglótico"], ["s6_dificultad_prevista_en_acceso_frontal_del_cuello", "acceso frontal del cuello"]]);
    if (c("s6_via_aerea_dificil_prevista_si") || dif.length) va.push("Vía aérea difícil prevista" + (dif.length ? " en " + y(dif) : ""));
    else if (c("s6_via_aerea_dificil_prevista_no")) va.push("Sin vía aérea difícil prevista");
    const bro = pick([["s6_riesgo_de_broncoaspiracion_agonista_glp_1", "agonista GLP-1"], ["s6_riesgo_de_broncoaspiracion_sintomas_digestivos_gastropa", "síntomas digestivos o gastroparesia"],
      ["s6_riesgo_de_broncoaspiracion_obstruccion_o_sangrado_diges", "obstrucción o sangrado digestivo"], ["s6_riesgo_de_broncoaspiracion_embarazo", "embarazo"],
      ["s6_riesgo_de_broncoaspiracion_urgencia_sin_ayuno", "urgencia sin ayuno"]]);
    if (bro.length) va.push("Riesgo de broncoaspiración por " + y(bro));
    else if (c("s6_riesgo_de_broncoaspiracion_no_identificado")) va.push("Sin riesgo de broncoaspiración identificado");
    if (t("s6_conducta_prevista")) va.push("Conducta prevista: " + t("s6_conducta_prevista"));
    if (va.length) P(frases(...va), "Vía aérea y riesgo de broncoaspiración");

    // ------------------------------------------------------------ 7. Estudios
    const es = [];
    const labs = [dato("hemoglobina", "s7_hb_g_dl", "g/dl"), dato("hematocrito", "s7_hto", "%"), dato("leucocitos", "s7_leucocitos_mm3", "/mm³"),
      dato("plaquetas", "s7_plaquetas"), dato("TP/INR", "s7_tp_inr"), dato("TTPa", "s7_ttpa_s", "s"), dato("glucosa", "s7_glucosa"),
      dato("creatinina", "s7_creatinina"), dato("potasio", "s7_k_meq_l", "mEq/l"), dato("sodio", "s7_na_meq_l", "mEq/l"),
      dato("hemoglobina glucosilada", "s7_hba1c", "%")].filter(Boolean);
    if (labs.length) es.push("Laboratorio" + (t("s7_fecha") ? " del " + t("s7_fecha") : "") + ": " + labs.join(", "));
    else if (t("s7_fecha")) es.push("Estudios del " + t("s7_fecha"));
    if (t("s7_grupo_y_rh")) es.push("Grupo y Rh: " + t("s7_grupo_y_rh"));
    if (t("s7_ecg_fecha_e_interpretacion")) es.push("Electrocardiograma: " + t("s7_ecg_fecha_e_interpretacion"));
    if (t("s7_radiografia_de_torax_u_otros")) es.push("Radiografía de tórax u otros estudios: " + t("s7_radiografia_de_torax_u_otros"));
    if (t("s7_prueba_de_embarazo")) es.push("Prueba de embarazo: " + t("s7_prueba_de_embarazo"));
    if (t("s7_interconsultas_especialidad_")) es.push("Interconsultas: " + t("s7_interconsultas_especialidad_"));
    if (t("s7_estudios_solicitados_y_para_")) es.push("Estudios solicitados: " + t("s7_estudios_solicitados_y_para_"));
    if (es.length) P(frases(...es), "Estudios de laboratorio, gabinete e interconsultas");

    // ------------------------------------------------------------ 8. Riesgo y pronóstico
    const ri = [];
    const asa = pick([["s8_estado_fisico_asa_i", "I"], ["s8_estado_fisico_asa_ii", "II"], ["s8_estado_fisico_asa_iii", "III"],
      ["s8_estado_fisico_asa_iv", "IV"], ["s8_estado_fisico_asa_v", "V"], ["s8_estado_fisico_asa_vi", "VI"]]);
    const e = c("s8_estado_fisico_asa_e");
    if (asa.length || e) ri.push("Estado físico ASA " + (asa.length ? asa.join("/") + (e ? "-E" : "") : "E (urgencia)") +
      (t("s8_justificacion_de_la_clase_as") ? " por " + t("s8_justificacion_de_la_clase_as") : ""));
    else if (t("s8_justificacion_de_la_clase_as")) ri.push("Justificación de la clase ASA: " + t("s8_justificacion_de_la_clase_as"));
    const cf = pick([["s8_capacidad_funcional_4_met", "≥ 4 MET"], ["s8_capacidad_funcional_4_met_2", "< 4 MET"], ["s8_capacidad_funcional_no_valorable", "no valorable"]]);
    if (cf.length || t("s8_dasi_puntos")) ri.push("Capacidad funcional: " + [cf[0], dato("DASI", "s8_dasi_puntos", "puntos")].filter(Boolean).join(", "));
    const esc = [dato("RCRI", "s8_rcri_lee_06"), dato("ARISCAT", "s8_ariscat"), t("s8_stop_bang_8") && "STOP-Bang " + (NUM.test(t("s8_stop_bang_8")) ? t("s8_stop_bang_8") + "/8" : t("s8_stop_bang_8")),
      t("s8_apfel_4") && "Apfel " + (NUM.test(t("s8_apfel_4")) ? t("s8_apfel_4") + "/4" : t("s8_apfel_4")),
      dato("escala de fragilidad clínica", "s8_escala_de_fragilidad_clinica")].filter(Boolean);
    const mc = pick([["s8_cognicion_basal_mini_cog_65__normal", "Mini-Cog normal"], ["s8_cognicion_basal_mini_cog_65__alterada", "Mini-Cog alterado"],
      ["s8_cognicion_basal_mini_cog_65__no_aplica", "Mini-Cog no aplica"]]);
    const esc2 = esc.concat(mc, t("s8_otras_escalas_caprini_child_") ? [t("s8_otras_escalas_caprini_child_")] : []);
    if (esc2.length) ri.push("Escalas: " + esc2.join(", "));
    if (t("s8_riesgo_anestesico_quirurgico")) ri.push("Riesgo anestésico-quirúrgico y pronóstico: " + t("s8_riesgo_anestesico_quirurgico"));
    const dec = pick([["s8_decision_proceder", "proceder"], ["s8_decision_optimizar_y_reprogramar", "optimizar y reprogramar"],
      ["s8_decision_diferir", "diferir"], ["s8_decision_interconsulta", "solicitar interconsulta"]]);
    const just = t("s8_justificacion");
    if (c("s8_condicion_no_optimizada_si")) ri.push("Condición no optimizada" + (dec.length ? "; se decide " + y(dec) : "") + (just ? " (" + just + ")" : ""));
    else if (c("s8_condicion_no_optimizada_no")) ri.push("Sin condición no optimizada" + (dec.length ? "; se decide " + y(dec) : "") + (just ? " (" + just + ")" : ""));
    else if (dec.length || just) ri.push("Decisión: " + [y(dec), just].filter(Boolean).join(". "));
    if (ri.length) P(frases(...ri), "Valoración del riesgo y pronóstico");

    // ------------------------------------------------------------ 9. Plan anestésico
    const pl = [];
    const tec = pick([["s9_tecnica_propuesta_anestesia_general", "anestesia general"], ["s9_tecnica_propuesta_regional_neuroaxial", "anestesia regional neuroaxial"],
      ["s9_tecnica_propuesta_bloqueo_de_nervio_periferico", "bloqueo de nervio periférico, plexo o plano fascial"],
      ["s9_tecnica_propuesta_cuidados_anestesicos_monitor", "cuidados anestésicos monitorizados"], ["s9_tecnica_propuesta_combinada_general_regional", "anestesia combinada (general y regional)"]]);
    if (tec.length) pl.push("Técnica propuesta: " + y(tec));
    if (t("s9_tecnica_especifica_metodo_de")) pl.push("Técnica específica, método de administración, fármacos y líquidos previstos: " + t("s9_tecnica_especifica_metodo_de"));
    const prof = pick([["s9_profundidad_planeada_asa_minima", "mínima"], ["s9_profundidad_planeada_asa_moderada", "moderada"], ["s9_profundidad_planeada_asa_profunda", "profunda"]]);
    if (prof.length) pl.push("Profundidad de sedación planeada: " + prof[0]);
    if (t("s9_alternativa_s_si_la_tecnica_")) pl.push("Alternativa si la técnica propuesta no es posible o falla: " + t("s9_alternativa_s_si_la_tecnica_"));
    const vap = pick([["s9_via_aerea_sin_instrumentacion_regional", "sin instrumentación"], ["s9_via_aerea_laringoscopia_directa", "laringoscopia directa"],
      ["s9_via_aerea_videolaringoscopia", "videolaringoscopia"], ["s9_via_aerea_supraglotico", "dispositivo supraglótico"], ["s9_via_aerea_secuencia_rapida", "secuencia rápida"],
      ["s9_via_aerea_intubacion_con_paciente_desp", "intubación con paciente despierto"], ["s9_via_aerea_plan_para_via_aerea_dificil_", "plan para vía aérea difícil con equipo y ayuda disponibles"]]);
    if (vap.length) pl.push("Vía aérea: " + y(vap));
    const mon = pick([["s9_monitoreo_y_accesos_adiciona_linea_arterial", "línea arterial"], ["s9_monitoreo_y_accesos_adiciona_cateter_venoso_central", "catéter venoso central"],
      ["s9_monitoreo_y_accesos_adiciona_monitoreo_neuromuscular_cuan", "monitoreo neuromuscular cuantitativo"],
      ["s9_monitoreo_y_accesos_adiciona_profundidad_anestesica_bis_u", "monitoreo de profundidad anestésica"], ["s9_monitoreo_y_accesos_adiciona_gasto_urinario", "gasto urinario"]]);
    if (t("s9_especificar_otro")) mon.push(t("s9_especificar_otro")); else if (c("s9_monitoreo_y_accesos_adiciona_otro")) mon.push("otro");
    if (mon.length) pl.push("Monitoreo y accesos adicionales al estándar: " + y(mon));
    else if (c("s9_monitoreo_y_accesos_adiciona_ninguno")) pl.push("Monitoreo estándar, sin monitoreo ni accesos adicionales");
    if (t("s9_analgesia_postoperatoria_pla")) pl.push("Analgesia postoperatoria: " + t("s9_analgesia_postoperatoria_pla"));
    if (t("s9_profilaxis_de_nvpo_segun_apf")) pl.push("Profilaxis de náusea y vómito postoperatorios: " + t("s9_profilaxis_de_nvpo_segun_apf"));
    const cs = pick([["s9_componentes_sanguineos_no_requiere", "no requiere"], ["s9_componentes_sanguineos_reserva_solicitada", "reserva solicitada"],
      ["s9_componentes_sanguineos_disponibles", "disponibles"]]);
    if (cs.length || t("s9_tipo_y_unidades")) pl.push("Componentes sanguíneos: " + [cs[0], t("s9_tipo_y_unidades")].filter(Boolean).join(", "));
    if (c("s9_acepta_transfusion_si")) pl.push("Acepta transfusión");
    else if (c("s9_acepta_transfusion_no_rechazo_documentado")) pl.push("No acepta transfusión (rechazo documentado)");
    const dst = pick([["s9_destino_postoperatorio_previ_recuperacion_y_domicilio", "recuperación y domicilio"],
      ["s9_destino_postoperatorio_previ_recuperacion_y_hospitalizaci", "recuperación y hospitalización"], ["s9_destino_postoperatorio_previ_terapia_intensiva", "terapia intensiva"]]);
    if (dst.length) pl.push("Destino postoperatorio previsto: " + y(dst));
    if (pl.length) P(frases(...pl), "Plan anestésico");

    // ------------------------------------------------------------ 10. Indicaciones
    const ind = [];
    const ay = [dato("sólidos desde", "s10_ayuno_de_solidos_desde_fecha"), dato("leche no humana o fórmula desde", "s10_leche_no_humana_o_formula_de"),
      dato("leche materna desde", "s10_leche_materna_desde"), dato("líquidos claros permitidos hasta", "s10_liquidos_claros_permitidos_h")].filter(Boolean);
    if (ay.length) ind.push(punto("Ayuno: " + ay.join("; ")));
    if (t("s10_medicamentos_el_dia_del_proc")) ind.push(punto("Medicamentos el día del procedimiento: " + t("s10_medicamentos_el_dia_del_proc")));
    if (t("s10_premedicacion_farmaco_dosis_")) ind.push(punto("Premedicación: " + t("s10_premedicacion_farmaco_dosis_")));
    [["s10_evento_traer_su_equipo_de_cpap", "Traer su equipo de CPAP."], ["s10_evento_acompanante_adulto_ambulator", "Acudir con un acompañante adulto que permanezca con el paciente."],
      ["s10_evento_dieta_liquida_24_h_antes_glp", "Dieta líquida 24 horas antes del procedimiento (agonista GLP-1 con riesgo)."],
      ["s10_evento_ultrasonido_gastrico_el_dia_", "Ultrasonido gástrico el día del procedimiento."], ["s10_evento_suspender_tabaco", "Suspender el tabaco."],
      ["s10_evento_retirar_protesis_joyeria_y_m", "Retirar prótesis, joyería y maquillaje."]].forEach(([n, x]) => { if (c(n)) ind.push(x); });
    if (t("s10_otras_indicaciones_y_recomen")) ind.push(punto(t("s10_otras_indicaciones_y_recomen")));
    if (c("s10_evento_indicaciones_entregadas_por_")) ind.push("Indicaciones entregadas por escrito al paciente.");
    if (ind.length) nota.parrafos.push({ etiqueta: "Indicaciones y recomendaciones", lista: ind });

    // ------------------------------------------------------------ 11. Información y consentimiento
    const ic = [];
    const otorga = pick([["s11_otorga_paciente", "al paciente"], ["s11_otorga_familiar_mas_cercano", "al familiar más cercano"],
      ["s11_otorga_representante_legal_o_tutor", "al representante legal o tutor"]]);
    const quien = otorga.length ? " " + otorga[0] + (t("s11_nombre_y_parentesco_si_no_es") ? " (" + t("s11_nombre_y_parentesco_si_no_es") + ")" : "") : "";
    const interp = c("s11_interprete_si") ? ", con intérprete" : "";
    if (c("s11_evento_se_explicaron_tecnica_altern"))
      ic.push("Se explicaron" + quien + interp + " la técnica, las alternativas, los beneficios, los riesgos frecuentes y graves, y las consecuencias de no aceptarla" +
        (c("s11_evento_se_resolvieron_dudas") ? ", y se resolvieron sus dudas" : ""));
    else {
      if (quien || interp) ic.push("Se informó" + quien + interp);
      if (c("s11_evento_se_resolvieron_dudas")) ic.push("Se resolvieron sus dudas");
    }
    if (c("s11_evento_consentimiento_informado_esp")) ic.push("Consentimiento informado específico para la anestesia, firmado");
    if (c("s11_evento_rechazo_informado_documentad")) ic.push("Rechazo informado documentado");
    if (c("s11_interprete_no") && !ic.length) ic.push("No requirió intérprete");
    if (!otorga.length && t("s11_nombre_y_parentesco_si_no_es") && !ic.length) ic.push("Otorga: " + t("s11_nombre_y_parentesco_si_no_es"));
    if (c("s11_voluntad_anticipada_o_indica_si") || t("s11_alcance_acordado_durante_la_"))
      ic.push("Cuenta con voluntad anticipada o indicación de no reanimar" + (t("s11_alcance_acordado_durante_la_") ? "; alcance acordado durante la anestesia: " + t("s11_alcance_acordado_durante_la_") : ""));
    else if (c("s11_voluntad_anticipada_o_indica_no")) ic.push("Sin voluntad anticipada ni indicación de no reanimar");
    if (ic.length) P(frases(...ic), "Información y consentimiento");

    // ------------------------------------------------------------ 12. Firma
    const firma = firmaTexto("firma_anestesiolog_nombre_completo", "firma_anestesiolog_cedula_profesional", "firma_anestesiolog_cedula_de_especialidad", "firma_anestesiolog_fecha_y_hora");
    if (firma) nota.parrafos.push({ etiqueta: "", texto: firma, firma: true });

    function firmaTexto(n, cp, ce, fh) {
      const d = [];
      if (t(n)) d.push(t(n));
      if (t(cp)) d.push("cédula profesional " + t(cp));
      if (t(ce)) d.push("cédula de especialidad " + t(ce));
      if (t(fh)) d.push("fecha y hora " + t(fh));
      return d.length ? punto("Anestesiólogo: " + d.join(", ")) : "";
    }

    if (nota.parrafos.length) bloques.push(nota);

    // ------------------------------------------------------------ 13. Valoración preinducción (aparte)
    const f2 = ["firma_anestesiolog_nombre_completo_2", "firma_anestesiolog_cedula_profesional_2", "firma_anestesiolog_cedula_de_especialidad_2", "firma_anestesiolog_fecha_y_hora_2"];
    if (seccionLlena("s13_") || f2.some(lleno)) {
      const pi = { titulo: "NOTA DE VALORACIÓN PREINDUCCIÓN (REEVALUACIÓN INMEDIATA ANTES DE INICIAR LA ANESTESIA)", parrafos: [] };
      const Q = (texto, etiqueta) => { if (texto && texto.trim()) pi.parrafos.push({ etiqueta: etiqueta || "", texto: texto.trim() }); };
      const lugar = pick([["s13_lugar_area_preoperatoria", "área preoperatoria"], ["s13_lugar_sala", "sala"]]);
      if (t("s13_especificar_otro")) lugar.push(t("s13_especificar_otro")); else if (c("s13_lugar_otro")) lugar.push("otro lugar");
      Q(frases(
        [dato("Fecha:", "s13_fecha"), dato("hora:", "s13_hora"), lugar.length ? "lugar: " + y(lugar) : ""].filter(Boolean).join(", "),
        [t("s1_nombre_completo_del_paciente") && "Paciente: " + t("s1_nombre_completo_del_paciente"), dato("fecha de nacimiento:", "s1_fecha_de_nacimiento"),
          dato("expediente:", "s1_no_de_expediente")].filter(Boolean).join(", "),
        t("s13_tiempo_desde_la_valoracion_d") ? "Tiempo desde la valoración preanestésica: " + u(t("s13_tiempo_desde_la_valoracion_d"), "días") : ""));
      const ver = pick([["s13_verificado_identidad_nombre_completo_y_", "identidad (nombre completo y fecha de nacimiento)"], ["s13_verificado_procedimiento_y_sitio", "procedimiento y sitio"],
        ["s13_verificado_alergias", "alergias"], ["s13_verificado_consentimiento_para_la_anest", "consentimiento para la anestesia en el expediente"],
        ["s13_verificado_medicamentos_tomados_o_suspe", "medicamentos tomados o suspendidos según lo indicado"],
        ["s13_verificado_estudios_y_componentes_sangu", "estudios y componentes sanguíneos disponibles"], ["s13_verificado_equipo_y_farmacos_de_anestes", "equipo y fármacos de anestesia"],
        ["s13_verificado_premedicacion_indicada_admin", "premedicación indicada administrada"]]);
      const q = [];
      if (ver.length) q.push("Se verifican " + y(ver));
      if (c("s13_verificado_sin_cambios_clinicos_desde_l")) q.push("Sin cambios clínicos desde la valoración");
      const ayr = [dato("sólidos", "s13_ayuno_real_solidos_h", "h"), dato("líquidos claros", "s13_liquidos_claros_h", "h")].filter(Boolean);
      if (ayr.length) q.push("Ayuno real: " + ayr.join(", "));
      const sv2 = [dato("TA", "s13_ta_mmhg", "mmHg"), dato("FC", "s13_fc_lpm", "lpm"), dato("SpO2", "s13_spo2", "%"), dato("temperatura", "s13_temp_c", "°C"),
        dato("glucemia", "s13_glucemia_si_aplica", "mg/dl")].filter(Boolean);
      if (sv2.length) q.push(sv2.join(", "));
      if (c("s13_sintomas_digestivos_glp_1_si")) q.push("Con síntomas digestivos (agonista GLP-1)");
      else if (c("s13_sintomas_digestivos_glp_1_no")) q.push("Sin síntomas digestivos (agonista GLP-1)");
      if (t("s13_cambios_clinicos_y_conducta_")) q.push("Cambios clínicos y conducta: " + t("s13_cambios_clinicos_y_conducta_"));
      if (c("s13_estado_fisico_asa_cambia_si") || t("s13_nueva_clase")) q.push("El estado físico ASA cambia" + (t("s13_nueva_clase") ? " a " + t("s13_nueva_clase") : "") + "; se informa al paciente y al familiar");
      else if (c("s13_estado_fisico_asa_cambia_no")) q.push("El estado físico ASA no cambia");
      Q(frases(...q));
      const fp = firmaTexto(...f2);
      if (fp) pi.parrafos.push({ etiqueta: "", texto: fp.replace(/^Anestesiólogo:/, "Anestesiólogo que reevalúa y administrará la anestesia:"), firma: true });
      if (pi.parrafos.length) bloques.push(pi);
    }
    return bloques;
  }

  // Texto plano (para copiar al expediente)
  function aTexto(bloques) {
    return bloques.map((b) => {
      const ps = b.parrafos.map((p) => {
        if (p.lista) return (p.etiqueta ? p.etiqueta + ":\n" : "") + p.lista.map((x, i) => (i + 1) + ".- " + x).join("\n");
        return (p.etiqueta ? p.etiqueta + ": " : "") + p.texto + (p.firma ? "\n\n______________________________\nFirma" : "");
      });
      return b.titulo + "\n\n" + ps.join("\n\n");
    }).join("\n\n\n");
  }

  window.Narrativa = { narrar, aTexto, _util: { u, y, punto } };
})();
