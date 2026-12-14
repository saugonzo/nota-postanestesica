/* Redacción narrativa de la nota postanestésica.
 * Sigue la secuencia de la unidad: identificación → ingreso a sala → técnica/inducción →
 * mantenimiento → transanestésico → líquidos → medicación → término/emersión →
 * pasa a (SV, Aldrete, RASS, Bromage) → entrega → indicaciones numeradas → firma.
 * Regla: solo se escribe lo que se llenó; si un campo, casilla o sección está vacío,
 * la frase o el párrafo completo se omite.
 *
 * narrar(g) recibe g(nombre) → texto ("" si está vacío) o true/false para casillas.
 * Devuelve una lista de bloques: {titulo, parrafos:[{etiqueta, texto}|{lista:[...]}]}.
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
    return /[.!?)\]]$/.test(s) && !/\)$/.test(s) ? s : (/[.!?]$/.test(s) ? s : s + ".");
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
    const alguno = (nombres) => nombres.some((n) => (typeof g(n) === "string" ? g(n).trim() !== "" : g(n) === true));
    const conPrefijo = (pref) => window.CAMPOS.filter((n) => n.startsWith(pref));
    const seccionLlena = (pref) => alguno(conPrefijo(pref));

    const bloques = [];
    const nota = { titulo: "NOTA POSTANESTÉSICA", parrafos: [] };
    const P = (texto, etiqueta) => { if (texto && texto.trim()) nota.parrafos.push({ etiqueta: etiqueta || "", texto: texto.trim() }); };

    // ------------------------------------------------------------ 1. Identificación
    const sexoF = c("s1_sexo_mujer"), sexoM = c("s1_sexo_hombre");
    P(frases(
      [t("s1_unidad_medica_hospital"), t("s1_servicio_quirofano_no")].filter(Boolean).join(", "),
      [t("s1_fecha_dd_mm_aaaa") && "Fecha: " + t("s1_fecha_dd_mm_aaaa"), t("s1_hora_de_elaboracion") && "hora de elaboración: " + t("s1_hora_de_elaboracion")].filter(Boolean).join(", ")
    ));
    const ident = [];
    if (t("s1_nombre_completo_del_paciente")) ident.push("Nombre: " + t("s1_nombre_completo_del_paciente"));
    if (t("s1_fecha_de_nacimiento")) ident.push("fecha de nacimiento: " + t("s1_fecha_de_nacimiento"));
    if (t("s1_edad")) ident.push("edad: " + u(t("s1_edad"), "años"));
    if (sexoF || sexoM) ident.push("sexo: " + (sexoF ? "mujer" : "hombre"));
    if (t("s1_no_de_expediente")) ident.push("expediente: " + t("s1_no_de_expediente"));
    if (t("s1_cama")) ident.push("cama: " + t("s1_cama"));
    if (t("s1_peso_kg")) ident.push("peso: " + u(t("s1_peso_kg"), "kg"));
    if (t("s1_talla_cm")) ident.push("talla: " + u(t("s1_talla_cm"), "cm"));
    if (t("s1_imc")) ident.push("IMC: " + u(t("s1_imc"), "kg/m²"));
    if (t("s1_alergias")) ident.push("alergias: " + t("s1_alergias"));
    P(punto(ident.join(", ")));

    // ------------------------------------------------------------ 2. Procedimiento
    const proc = [];
    if (t("s2_diagnostico_preoperatorio")) proc.push("Diagnóstico preoperatorio: " + t("s2_diagnostico_preoperatorio"));
    if (t("s2_diagnostico_postoperatorio")) proc.push("Diagnóstico postoperatorio: " + t("s2_diagnostico_postoperatorio"));
    const tipoAt = pick([["s2_tipo_programada", "programada"], ["s2_tipo_urgencia", "de urgencia"],
      ["s2_atencion_hospitalizacion", "con hospitalización"], ["s2_atencion_ambulatoria", "ambulatoria"]]);
    if (t("s2_cirugia_procedimiento_realiz")) proc.push("Cirugía o procedimiento realizado: " + t("s2_cirugia_procedimiento_realiz") + (tipoAt.length ? " (" + tipoAt.join(", ") + ")" : ""));
    else if (tipoAt.length) proc.push("Cirugía " + tipoAt.join(", "));
    if (t("s2_cirujano_responsable")) proc.push("Cirujano responsable: " + t("s2_cirujano_responsable"));
    if (t("s2_anestesiologo_s_responsable_")) proc.push("Anestesiólogo(s) responsable(s): " + t("s2_anestesiologo_s_responsable_"));
    const asa = pick([["s2_estado_fisico_asa_i", "I"], ["s2_estado_fisico_asa_ii", "II"], ["s2_estado_fisico_asa_iii", "III"],
      ["s2_estado_fisico_asa_iv", "IV"], ["s2_estado_fisico_asa_v", "V"], ["s2_estado_fisico_asa_vi", "VI"]]);
    if (asa.length || c("s2_estado_fisico_asa_e")) proc.push("Estado físico ASA " + asa.join("/") + (c("s2_estado_fisico_asa_e") ? (asa.length ? "-E" : "E (urgencia)") : ""));
    if (t("s2_posicion_quirurgica")) proc.push("Posición quirúrgica: " + t("s2_posicion_quirurgica"));
    if (t("s2_ayuno_h")) proc.push("Ayuno: " + u(t("s2_ayuno_h"), "h"));
    P(frases(...proc));

    const docs = pick([["s2_documentos_integrados_al_exp_valoracion_preanestesica", "valoración preanestésica"],
      ["s2_documentos_integrados_al_exp_consentimiento_informado_esp", "consentimiento informado específico para la anestesia, firmado"],
      ["s2_documentos_integrados_al_exp_lista_de_verificacion_de_cir", "lista de verificación de cirugía segura"],
      ["s2_documentos_integrados_al_exp_registro_de_transfusion_si_a", "registro de transfusión"]]);
    const torn = [];
    if (c("s2_isquemia_por_torniquete_no_aplica") && !alguno(["s2_isquemia_por_torniquete_si", "s2_sitio", "s2_hora_de_inflado", "s2_hora_de_desinflado", "s2_total_min"]))
      torn.push("Sin isquemia por torniquete");
    else if (alguno(["s2_isquemia_por_torniquete_si", "s2_sitio", "s2_hora_de_inflado", "s2_hora_de_desinflado", "s2_total_min"])) {
      let s = "Isquemia por torniquete";
      if (t("s2_sitio")) s += " en " + t("s2_sitio");
      if (t("s2_hora_de_inflado")) s += ", inflado a las " + t("s2_hora_de_inflado");
      if (t("s2_hora_de_desinflado")) s += ", desinflado a las " + t("s2_hora_de_desinflado");
      if (t("s2_total_min")) s += ", tiempo total " + u(t("s2_total_min"), "min");
      torn.push(s);
    }
    P(frases(docs.length ? "Documentos integrados al expediente: " + y(docs) : "", ...torn));

    // Resumen de la plantilla de la unidad: "Paciente (mujer/hombre) de (edad) postoperado de (cirugía) bajo (técnica)".
    const tecnicas = pick([
      ["s4_general_balanceada", "anestesia general balanceada"], ["s4_general_endovenosa_total_tiva", "anestesia general endovenosa total (TIVA)"],
      ["s4_general_inhalatoria", "anestesia general inhalatoria"], ["s4_regional_neuroaxial_subaracnoidea", "bloqueo subaracnoideo"],
      ["s4_regional_neuroaxial_epidural", "bloqueo epidural"], ["s4_regional_neuroaxial_combinada_subaracnoidea_epid", "bloqueo combinado subaracnoideo-epidural"],
      ["s4_regional_neuroaxial_caudal", "bloqueo caudal"], ["s4_otras_bloqueo_de_nervio_periferico", "bloqueo de nervio periférico, plexo o plano fascial"],
      ["s4_otras_cuidados_anestesicos_monitor", "cuidados anestésicos monitorizados"], ["s4_otras_combinada_general_regional", "anestesia combinada (general y regional)"]]);
    if ((sexoF || sexoM || t("s1_edad")) && (t("s2_cirugia_procedimiento_realiz") || tecnicas.length)) {
      let s = "Paciente" + (sexoF ? " mujer" : sexoM ? " hombre" : "") + (t("s1_edad") ? " de " + u(t("s1_edad"), "años") : "");
      const cx = t("s2_cirugia_procedimiento_realiz");
      if (cx) s += ", " + (sexoF ? "postoperada" : sexoM ? "postoperado" : "a quien se realizó") + (sexoF || sexoM ? " de " : " ") + (/^[A-ZÁÉÍÓÚÑ][a-záéíóúñü]/.test(cx) ? cx.charAt(0).toLowerCase() + cx.slice(1) : cx);
      if (tecnicas.length) s += ", bajo " + y(tecnicas);
      P(punto(s));
    }

    // ------------------------------------------------------------ 3. Ingreso a sala
    const ing = [];
    const estado = pick([["s3_estado_al_ingreso_consciente_y_orientado", "consciente y orientado"], ["s3_estado_al_ingreso_ansioso", "ansioso"],
      ["s3_estado_al_ingreso_confuso_desorientado", "confuso o desorientado"], ["s3_estado_al_ingreso_con_premedicacion_o_sedacion", "con premedicación o sedación"],
      ["s3_estado_al_ingreso_con_dolor", "con dolor"], ["s3_estado_al_ingreso_deficit_neurologico_previo", "con déficit neurológico previo"],
      ["s3_estado_al_ingreso_intubado_ventilacion_mecanic", "intubado con ventilación mecánica"], ["s3_estado_al_ingreso_con_vasopresores_o_inotropic", "con vasopresores o inotrópicos"],
      ["s3_estado_al_ingreso_palido_diaforetico", "pálido o diaforético"], ["s3_estado_al_ingreso_otro", "otro"]]).filter((x) => x !== "otro" || !t("s3_especificar_dolor_deficit_ot"));
    if (t("s3_sala_no") || estado.length || t("s3_especificar_dolor_deficit_ot")) {
      let s = "Ingresa a sala" + (t("s3_sala_no") ? " " + t("s3_sala_no") : "");
      if (estado.length) s += " " + estado.join(", ");
      if (t("s3_especificar_dolor_deficit_ot")) s += (estado.length ? " (" + t("s3_especificar_dolor_deficit_ot") + ")" : ": " + t("s3_especificar_dolor_deficit_ot"));
      ing.push(s);
    }
    const der = pick([["s3_monitoreo_ecg_continuo_derivaciones_di", "DII"], ["s3_monitoreo_v5", "V5"]]);
    if (t("s3_otra_derivacion")) der.push(t("s3_otra_derivacion")); else if (c("s3_monitoreo_otra")) der.push("otra");
    const mon = [];
    if (c("s3_monitoreo_pani")) mon.push("presión arterial no invasiva");
    if (der.length) mon.push("ECG continuo en derivación" + (der.length > 1 ? "es " : " ") + y(der));
    mon.push(...pick([["s3_monitoreo_oximetria", "oximetría de pulso"], ["s3_monitoreo_capnografia", "capnografía"], ["s3_monitoreo_temperatura", "temperatura"],
      ["s3_monitoreo_profundidad_anestesica_bis_u", "profundidad anestésica (BIS u otro)"], ["s3_monitoreo_bloqueo_neuromuscular_tof", "bloqueo neuromuscular (TOF)"],
      ["s3_monitoreo_presion_invasiva_pvc", "presión invasiva / PVC"], ["s3_monitoreo_gasto_urinario", "gasto urinario"], ["s3_monitoreo_analizador_de_gases", "analizador de gases"]]));
    const sv0 = [];
    if (t("s3_ta_inicial_mmhg")) sv0.push("TA " + u(t("s3_ta_inicial_mmhg"), "mmHg"));
    if (t("s3_fc_lpm")) sv0.push("FC " + u(t("s3_fc_lpm"), "lpm"));
    if (t("s3_fr_rpm")) sv0.push("FR " + u(t("s3_fr_rpm"), "rpm"));
    if (t("s3_spo2")) sv0.push("SpO2 " + u(t("s3_spo2"), "%"));
    if (t("s3_temp_c")) sv0.push("temperatura " + u(t("s3_temp_c"), "°C"));
    if (t("s3_glasgow_o_v_m_si_aplica")) sv0.push("Glasgow " + t("s3_glasgow_o_v_m_si_aplica"));
    if (t("s3_ritmo_ecg_agregados")) sv0.push("ritmo ECG " + t("s3_ritmo_ecg_agregados"));
    if (mon.length || sv0.length) {
      let s = mon.length ? "Se inicia monitoreo con " + y(mon) : "Signos vitales iniciales";
      if (sv0.length) s += (mon.length ? ", con signos vitales iniciales de " : ": ") + sv0.join(", ");
      ing.push(s);
    }
    const o2 = pick([["s3_o2_suplementario_sin_anestes_puntas_nasales", "puntas nasales"], ["s3_o2_suplementario_sin_anestes_mascarilla_simple", "mascarilla simple"],
      ["s3_o2_suplementario_sin_anestes_mascarilla_con_reservorio", "mascarilla con reservorio"]]);
    if (o2.length || t("s3_o2_l_min")) ing.push("Se administra oxígeno" + (o2.length ? " por " + y(o2) : "") + (t("s3_o2_l_min") ? " a " + u(t("s3_o2_l_min"), "L/min") : ""));
    else if (c("s3_o2_suplementario_sin_anestes_no_aire_ambiente")) ing.push("Sin oxígeno suplementario (aire ambiente)");
    P(frases(...ing), "Ingreso a sala");

    // ------------------------------------------------------------ 4. Técnica
    const tec = [];
    if (c("s4_hubo_cambio_de_tecnica_si") || t("s4_motivo_del_cambio")) tec.push("Hubo cambio de técnica anestésica" + (t("s4_motivo_del_cambio") ? "; motivo: " + t("s4_motivo_del_cambio") : ""));
    else if (c("s4_hubo_cambio_de_tecnica_no")) tec.push("Sin cambio de técnica");
    P(frases(y(tecnicas), ...tec), "Técnica anestésica");

    // 4B, 4C y 4D se narran antes de la inducción, salvo que el bloqueo se haya hecho bajo anestesia general.
    const p4b = parrafo4B(), p4c = parrafo4C(), p4d = parrafo4D();
    const bGA = c("s4b_paciente_durante_la_puncion_anestesia_general");
    const cGA = c("s4c_paciente_durante_el_bloqueo_anestesia_general");
    if (!bGA) P(p4b, "Anestesia neuroaxial");
    if (!cGA) P(p4c, "Bloqueo de nervio periférico, plexo o plano fascial");
    P(parrafoSed(), "Sedación complementaria");
    P(p4d, "Cuidados anestésicos monitorizados");
    P(parrafo4A(), "Inducción y vía aérea");
    if (bGA) P(p4b, "Anestesia neuroaxial");
    if (cGA) P(p4c, "Bloqueo de nervio periférico, plexo o plano fascial");
    const mant = [];
    if (t("s4a_mantenimiento_hipnotico_y_do")) mant.push(cap(t("s4a_mantenimiento_hipnotico_y_do")));
    if (t("s4a_analgesia_opioide_dosis_tota")) mant.push("Analgesia: " + t("s4a_analgesia_opioide_dosis_tota"));
    if (t("s4a_bloqueador_neuromuscular_bol")) mant.push("Bloqueador neuromuscular: " + t("s4a_bloqueador_neuromuscular_bol"));
    P(frases(...mant), "Mantenimiento");

    function parrafo4A() {
      const f = [];
      // Preoxigenación
      const pre = [];
      pre.push(...pick([["s4a_preoxigenacion_mascarilla_facial", "con mascarilla facial"], ["s4a_preoxigenacion_mascarilla_con_presion_posit", "con mascarilla con presión positiva (CPAP/VNI)"],
        ["s4a_preoxigenacion_puntas_nasales_de_alto_flujo", "con puntas nasales de alto flujo"], ["s4a_preoxigenacion_volumen_corriente_3_min", "a volumen corriente durante al menos 3 min"],
        ["s4a_preoxigenacion_8_respiraciones_profundas", "con 8 respiraciones profundas"], ["s4a_preoxigenacion_cabecera_elevada_rampa", "con cabecera elevada o en rampa"],
        ["s4a_preoxigenacion_oxigenacion_apneica", "con oxigenación apneica"]]));
      if (t("s4a_o2_l_min")) pre.push("con oxígeno a " + u(t("s4a_o2_l_min"), "L/min"));
      if (t("s4a_duracion_min")) pre.push("durante " + u(t("s4a_duracion_min"), "min"));
      if (t("s4a_o2_espirado_alcanzado")) pre.push("alcanzando O2 espirado de " + u(t("s4a_o2_espirado_alcanzado"), "%"));
      if (pre.length) f.push("Se preoxigena " + pre.join(", "));
      // Inducción
      const ind = pick([["s4a_induccion_endovenosa", "endovenosa"], ["s4a_induccion_inhalatoria", "inhalatoria"]]);
      const sr = c("s4a_induccion_secuencia_rapida"), pc = c("s4a_induccion_presion_cricoidea");
      if (ind.length || sr || pc || t("s4a_farmacos_de_induccion_y_dosi")) {
        let s = "Se realiza inducción" + (ind.length ? " " + y(ind) : "") + (sr ? " de secuencia rápida" : "") + (pc ? " con presión cricoidea" : "");
        if (t("s4a_farmacos_de_induccion_y_dosi")) s += (pc ? ", " : " ") + "con " + t("s4a_farmacos_de_induccion_y_dosi");
        f.push(s);
      }
      // Ventilación con mascarilla
      if (c("s4a_ventilacion_con_mascarilla_h_no_se_intento")) f.push("No se intentó ventilación con mascarilla");
      else {
        const han = pick([["s4a_ventilacion_con_mascarilla_h_1", "1"], ["s4a_ventilacion_con_mascarilla_h_2", "2"], ["s4a_ventilacion_con_mascarilla_h_3", "3"], ["s4a_ventilacion_con_mascarilla_h_4", "4"]]);
        if (han.length) f.push("Ventilación con mascarilla Han " + han.join("/"));
      }
      // Laringoscopia
      const lar = pick([["s4a_laringoscopia_directa", "laringoscopia directa"], ["s4a_laringoscopia_videolaringoscopia", "videolaringoscopia"], ["s4a_laringoscopia_fibrobroncoscopia", "fibrobroncoscopia"]]);
      const coad = pick([["s4a_coadyuvantes_estilete", "estilete"], ["s4a_coadyuvantes_bougie", "bougie"], ["s4a_coadyuvantes_manipulacion_laringea_extern", "manipulación laríngea externa"]]);
      const cor = pick([["s4a_cormack_lehane_i", "I"], ["s4a_cormack_lehane_ii", "II"], ["s4a_cormack_lehane_iii", "III"], ["s4a_cormack_lehane_iv", "IV"]]);
      const lq = [];
      if (t("s4a_hoja_modelo_de_videolaringos")) lq.push("con " + t("s4a_hoja_modelo_de_videolaringos"));
      if (coad.length) lq.push("con apoyo de " + y(coad));
      if (cor.length) lq.push("Cormack-Lehane " + cor.join("/"));
      if (t("s4a_vidiac")) lq.push("VIDIAC " + t("s4a_vidiac"));
      if (t("s4a_intentos")) lq.push("número de intentos: " + t("s4a_intentos"));
      if (lar.length || lq.length) f.push((lar.length ? "Se realiza " + y(lar) + (lq.length ? (lq[0].startsWith("con ") ? " " : ", ") : "") : "Laringoscopia: ") + lq.join(", "));
      // Dispositivo
      const disp = pick([["s4a_dispositivo_orotraqueal", "se intuba por vía orotraqueal"], ["s4a_dispositivo_nasotraqueal", "se intuba por vía nasotraqueal"],
        ["s4a_dispositivo_supraglotico", "se coloca dispositivo supraglótico"], ["s4a_dispositivo_mascarilla_facial", "se mantiene la vía aérea con mascarilla facial"],
        ["s4a_dispositivo_traqueostomia", "se conecta a traqueostomía"]]);
      const dq = [];
      if (t("s4a_tipo_y_calibre_no")) dq.push((disp.length ? "con " : "") + t("s4a_tipo_y_calibre_no"));
      if (t("s4a_fijacion_cm")) dq.push("fijo a " + u(t("s4a_fijacion_cm"), "cm"));
      if (t("s4a_neumotaponamiento_cmh2o")) dq.push("neumotaponamiento a " + u(t("s4a_neumotaponamiento_cmh2o"), "cmH2O") + " medido con manómetro");
      if (disp.length || dq.length) f.push((disp.length ? y(disp) + (dq.length ? (dq[0].startsWith("con ") ? " " : ", ") : "") : "Dispositivo: ") + dq.join(", "));
      // Corroboración
      const corr = pick([["s4a_colocacion_corroborada_por_capnografia_con_onda_sosteni", "capnografía con onda sostenida (≥ 7 respiraciones)"],
        ["s4a_colocacion_corroborada_por_auscultacion_bilateral", "auscultación bilateral"], ["s4a_colocacion_corroborada_por_expansion_toracica_bilateral", "expansión torácica bilateral"],
        ["s4a_colocacion_corroborada_por_columna_de_vapor", "columna de vapor"], ["s4a_colocacion_corroborada_por_ultrasonido", "ultrasonido"],
        ["s4a_colocacion_corroborada_por_fibrobroncoscopia", "fibrobroncoscopia"]]);
      if (corr.length) f.push("Se corrobora la colocación por " + y(corr));
      if (c("s4a_colocacion_corroborada_por_no_se_dispuso_de_capnografia") || t("s4a_motivo_si_no_hubo_capnografi"))
        f.push("No se dispuso de capnografía" + (t("s4a_motivo_si_no_hubo_capnografi") ? " (motivo: " + t("s4a_motivo_si_no_hubo_capnografi") + ")" : ""));
      // Protección, lesión y vía aérea difícil
      if (c("s4a_proteccion_ocular_y_de_punto_si")) f.push("Se verifica protección ocular y de puntos de presión");
      else if (c("s4a_proteccion_ocular_y_de_punto_no")) f.push("No se verificó protección ocular ni de puntos de presión");
      if (c("s4a_lesion_dental_o_de_mucosa_si")) f.push("Se presenta lesión dental o de mucosa");
      else if (c("s4a_lesion_dental_o_de_mucosa_no")) f.push("Sin lesión dental ni de mucosa");
      if (c("s4a_via_aerea_dificil_si") || t("s4a_via_aerea_dificil_dificultad")) f.push("Vía aérea difícil" + (t("s4a_via_aerea_dificil_dificultad") ? ": " + t("s4a_via_aerea_dificil_dificultad") : ""));
      else if (c("s4a_via_aerea_dificil_no")) f.push("Sin vía aérea difícil");
      // Ventilación
      const vm = [];
      if (t("s4a_modo_vcv_pcv_simv_psv_otro")) vm.push("en modo " + t("s4a_modo_vcv_pcv_simv_psv_otro"));
      if (t("s4a_vt_programado_o_espirado_ml")) vm.push("volumen corriente " + u(t("s4a_vt_programado_o_espirado_ml"), "ml"));
      if (t("s4a_fr_rpm")) vm.push("FR " + u(t("s4a_fr_rpm"), "rpm"));
      if (t("s4a_peep")) vm.push("PEEP " + u(t("s4a_peep"), "cmH2O"));
      if (t("s4a_p_inspiratoria_soporte_cmh2o")) vm.push("presión inspiratoria o de soporte " + u(t("s4a_p_inspiratoria_soporte_cmh2o"), "cmH2O"));
      if (t("s4a_p_pico_cmh2o")) vm.push("presión pico " + u(t("s4a_p_pico_cmh2o"), "cmH2O"));
      if (t("s4a_i_e")) vm.push("relación I:E " + t("s4a_i_e"));
      if (t("s4a_fio2_flujo_o2")) vm.push("FiO2 / flujo de O2 " + t("s4a_fio2_flujo_o2"));
      if (vm.length) f.push("Se acopla a ventilación mecánica " + vm.join(", "));
      return frases(...f);
    }

    function parrafo4B() {
      const f = [];
      const tipos = pick([["s4_regional_neuroaxial_subaracnoidea", "bloqueo subaracnoideo"], ["s4_regional_neuroaxial_epidural", "bloqueo epidural"],
        ["s4_regional_neuroaxial_combinada_subaracnoidea_epid", "bloqueo combinado subaracnoideo-epidural"], ["s4_regional_neuroaxial_caudal", "bloqueo caudal"]]);
      if (!seccionLlena("s4b_")) return "";
      const pos = pick([["s4b_posicion_sedente", "sedente"], ["s4b_posicion_decubito_lateral_der", "decúbito lateral derecho"],
        ["s4b_posicion_decubito_lateral_izq", "decúbito lateral izquierdo"], ["s4b_posicion_decubito_prono", "decúbito prono"]]);
      const pac = pick([["s4b_paciente_durante_la_puncion_despierto", "despierto"], ["s4b_paciente_durante_la_puncion_sedacion_leve", "bajo sedación leve"],
        ["s4b_paciente_durante_la_puncion_anestesia_general", "bajo anestesia general"]]);
      let s1 = "Se realiza " + (tipos.length ? y(tipos) : "técnica neuroaxial");
      if (pos.length) s1 += " con paciente en posición " + y(pos);
      if (pac.length) s1 += (pos.length ? ", " : " con paciente ") + y(pac);
      f.push(s1);
      const pausa = c("s4b_seguridad_pausa_de_seguridad_con_enfer");
      const est = c("s4b_evento_tecnica_esteril_completa_gor");
      const ant = t("s4b_antisepsia_con");
      const pre = [];
      if (pausa) pre.push("previa pausa de seguridad con enfermería (paciente, procedimiento y sitio verificados)");
      if (est && ant) pre.push("con técnica estéril completa (gorro, cubrebocas, guantes y campo estériles) y antisepsia con " + ant);
      else if (est) pre.push("con técnica estéril completa (gorro, cubrebocas, guantes y campo estériles)");
      else if (ant) pre.push("previa antisepsia con " + ant);
      const ab = pick([["s4b_abordaje_medial", "medial"], ["s4b_abordaje_paramedial", "paramedial"]]);
      const core = [];
      if (t("s4b_aguja_tipo_calibre")) core.push("se introduce aguja " + t("s4b_aguja_tipo_calibre"));
      if (ab.length) core.push((core.length ? "por abordaje " : "abordaje ") + y(ab));
      if (t("s4b_espacio_intervertebral")) core.push("en espacio intervertebral " + t("s4b_espacio_intervertebral"));
      if (t("s4b_intentos")) core.push("número de intentos: " + t("s4b_intentos"));
      if (t("s4b_caracteristicas_del_lcr_prue")) core.push("LCR / pérdida de resistencia: " + t("s4b_caracteristicas_del_lcr_prue"));
      if (pre.length || core.length) f.push([pre.join(", "), core.join(", ")].filter(Boolean).join(", "));
      if (t("s4b_anestesico_local_concentraci") || t("s4b_adyuvantes_dosis_y_via"))
        f.push("Se administra " + y([t("s4b_anestesico_local_concentraci"), t("s4b_adyuvantes_dosis_y_via") && "adyuvantes: " + t("s4b_adyuvantes_dosis_y_via")].filter(Boolean)));
      const iny = pick([["s4b_seguridad_aspiracion_negativa_antes_de", "con aspiración negativa previa"], ["s4b_seguridad_inyeccion_fraccionada", "de forma fraccionada"]]);
      if (iny.length) f.push("Se inyecta " + y(iny));
      if (t("s4b_latencia_min") && t("s4b_nivel_sensitivo")) f.push("Latencia de " + u(t("s4b_latencia_min"), "min") + " con nivel sensitivo " + t("s4b_nivel_sensitivo"));
      else if (t("s4b_latencia_min")) f.push("Latencia de " + u(t("s4b_latencia_min"), "min"));
      else if (t("s4b_nivel_sensitivo")) f.push("Nivel sensitivo " + t("s4b_nivel_sensitivo"));
      if (c("s4b_cateter_epidural_si") || t("s4b_cateter_calibre_cm_en_espaci")) f.push("Se coloca catéter epidural" + (t("s4b_cateter_calibre_cm_en_espaci") ? " (calibre / cm en espacio / marca en piel: " + t("s4b_cateter_calibre_cm_en_espaci") + ")" : ""));
      else if (c("s4b_cateter_epidural_no")) f.push("Sin catéter epidural");
      if (t("s4b_dosis_de_prueba_farmaco_dosi")) f.push("Dosis de prueba: " + t("s4b_dosis_de_prueba_farmaco_dosi"));
      const ev = pick([["s4b_eventos_parestesia", "parestesia"], ["s4b_eventos_puncion_hematica", "punción hemática"], ["s4b_eventos_puncion_dural_accidental", "punción dural accidental"]]);
      if (ev.length) f.push("Eventos durante la punción o la inyección: " + y(ev) + (t("s4b_evento_dolor_o_parestesia_ho") ? "; " + t("s4b_evento_dolor_o_parestesia_ho") : ""));
      else if (t("s4b_evento_dolor_o_parestesia_ho")) f.push("Evento, dolor o parestesia: " + t("s4b_evento_dolor_o_parestesia_ho"));
      else if (c("s4b_eventos_ninguno")) f.push("Sin eventos durante la punción ni la inyección");
      return frases(...f);
    }

    function parrafo4C() {
      if (!seccionLlena("s4c_")) return "";
      const f = [];
      const pac = pick([["s4c_paciente_durante_el_bloqueo_despierto", "despierto"], ["s4c_paciente_durante_el_bloqueo_sedacion_leve", "bajo sedación leve"],
        ["s4c_paciente_durante_el_bloqueo_anestesia_general", "bajo anestesia general"]]);
      const guia = pick([["s4c_guia_ultrasonido_dispersion_visua", "guiado por ultrasonido con dispersión visualizada"], ["s4c_guia_referencias_anatomicas", "por referencias anatómicas"]]);
      const pre = [];
      if (c("s4c_seguridad_pausa_de_seguridad_con_enfer")) pre.push("previa pausa de seguridad con enfermería (paciente, sitio y lado marcados y verificados)");
      if (c("s4c_seguridad_tecnica_esteril_completa")) pre.push("con técnica estéril completa");
      let s1 = (pre.length ? pre.join(", ") + ", se realiza " : "Se realiza ") + (t("s4c_bloqueo_s_realizado_s_y_lado") || "bloqueo de nervio periférico, plexo o plano fascial");
      if (guia.length) s1 += ", " + y(guia);
      if (pac.length) s1 += ", con paciente " + y(pac);
      if (t("s4c_posicion_del_paciente_y_de_l")) s1 += "; posición: " + t("s4c_posicion_del_paciente_y_de_l");
      f.push(s1);
      const ad = [];
      if (t("s4c_aguja")) ad.push("con aguja " + t("s4c_aguja"));
      if (t("s4c_anestesico_local_concentraci")) ad.push("se administra " + t("s4c_anestesico_local_concentraci"));
      if (t("s4c_dosis_total_mg_y_mg_kg")) ad.push("dosis total " + t("s4c_dosis_total_mg_y_mg_kg"));
      if (t("s4c_adyuvantes")) ad.push("adyuvantes: " + t("s4c_adyuvantes"));
      if (ad.length) f.push(ad.join(", "));
      const iny = pick([["s4c_seguridad_aspiracion_negativa_antes_de", "con aspiración negativa previa"], ["s4c_seguridad_inyeccion_fraccionada", "de forma fraccionada"]]);
      if (iny.length) f.push("Se inyecta " + y(iny));
      if (t("s4c_latencia")) f.push("Latencia: " + u(t("s4c_latencia"), "min"));
      const ev = pick([["s4c_eventos_dolor_parestesia_a_la_inyecc", "dolor o parestesia a la inyección"], ["s4c_eventos_resistencia_alta_a_la_inyecc", "resistencia alta a la inyección"],
        ["s4c_eventos_aspiracion_hematica", "aspiración hemática"]]);
      if (ev.length) f.push("Eventos: " + y(ev) + (t("s4c_hora_y_conducta_ante_el_even") ? "; " + t("s4c_hora_y_conducta_ante_el_even") : ""));
      else if (t("s4c_hora_y_conducta_ante_el_even")) f.push("Evento, hora y conducta: " + t("s4c_hora_y_conducta_ante_el_even"));
      else if (c("s4c_eventos_ninguno")) f.push("Sin eventos durante el bloqueo");
      return frases(...f);
    }

    function parrafoSed() {
      const f = [];
      if (t("ssedacion_complementaria_del__farmacos_de_sedacion_y_analg")) f.push("Se administra sedación complementaria con " + t("ssedacion_complementaria_del__farmacos_de_sedacion_y_analg").replace(/\s*\n+\s*/g, "; "));
      const prof = pick([["ssedacion_complementaria_del__profundidad_maxima_asa_minima", "mínima"], ["ssedacion_complementaria_del__profundidad_maxima_asa_moderada", "moderada"], ["ssedacion_complementaria_del__profundidad_maxima_asa_profunda", "profunda"]]);
      if (prof.length) f.push("Profundidad máxima de sedación (ASA): " + prof.join("/"));
      if (c("ssedacion_complementaria_del__via_aerea_ninguno")) f.push("Sin soporte de vía aérea");
      const va = pick([["ssedacion_complementaria_del__via_aerea_canula_oro_nasofaringea", "cánula oro o nasofaríngea"], ["ssedacion_complementaria_del__via_aerea_alto_flujo", "oxígeno por puntas nasales de alto flujo"],
        ["ssedacion_complementaria_del__via_aerea_ventilacion_con_mascarilla", "ventilación asistida con mascarilla"]]);
      if (va.length) f.push("Soporte de vía aérea con " + y(va));
      return frases(...f);
    }

    function parrafo4D() {
      if (!seccionLlena("s4d_")) return "";
      const f = [];
      if (t("s4d_farmacos_y_dosis")) f.push("Cuidados anestésicos monitorizados con " + t("s4d_farmacos_y_dosis"));
      const prof = pick([["s4d_profundidad_maxima_asa_minima", "mínima"], ["s4d_profundidad_maxima_asa_moderada", "moderada"], ["s4d_profundidad_maxima_asa_profunda", "profunda"]]);
      if (prof.length) f.push("Profundidad máxima de sedación (ASA): " + prof.join("/"));
      if (c("s4d_profundidad_maxima_asa_anestesia_general_llene_4a")) f.push("Progresa a anestesia general");
      if (c("s4d_via_aerea_ninguno")) f.push("Sin soporte de vía aérea");
      const va = pick([["s4d_via_aerea_canula_oro_nasofaringea", "cánula oro o nasofaríngea"], ["s4d_via_aerea_alto_flujo", "oxígeno por puntas nasales de alto flujo"],
        ["s4d_via_aerea_ventilacion_con_mascarilla", "ventilación asistida con mascarilla"]]);
      if (va.length) f.push("Soporte de vía aérea con " + y(va));
      if (t("s4d_anestesico_local_aplicado_po")) f.push("Anestésico local aplicado por el médico que realiza el procedimiento: " + t("s4d_anestesico_local_aplicado_po"));
      return frases(...f);
    }

    // ------------------------------------------------------------ 5. Transanestésico
    const tr = [];
    const rg = [];
    if (t("s5_tam_rango_mmhg")) rg.push("TAM " + u(t("s5_tam_rango_mmhg"), "mmHg"));
    if (t("s5_fc_rango_lpm")) rg.push("FC " + u(t("s5_fc_rango_lpm"), "lpm"));
    if (t("s5_fr_rango_rpm")) rg.push("FR " + u(t("s5_fr_rango_rpm"), "rpm"));
    if (t("s5_spo2_rango")) rg.push("SpO2 " + u(t("s5_spo2_rango"), "%"));
    if (t("s5_etco2_rango_mmhg")) rg.push("EtCO2 " + u(t("s5_etco2_rango_mmhg"), "mmHg"));
    if (rg.length) tr.push("Signos vitales en rangos de " + rg.join(", "));
    if (t("s5_ritmo_ecg_predominante")) tr.push("Ritmo ECG predominante: " + t("s5_ritmo_ecg_predominante"));
    const inc = pick([["s5_incidentes_accidentes_hipotension", "hipotensión"], ["s5_incidentes_accidentes_hipertension", "hipertensión"],
      ["s5_incidentes_accidentes_bradicardia", "bradicardia"], ["s5_incidentes_accidentes_arritmia", "arritmia"], ["s5_incidentes_accidentes_cambios_del_st_isquemia", "cambios del ST o isquemia"],
      ["s5_incidentes_accidentes_desaturacion_spo2_90", "desaturación (SpO2 < 90 %)"], ["s5_incidentes_accidentes_nausea_vomito", "náusea o vómito"],
      ["s5_incidentes_accidentes_laringo_broncoespasmo", "laringoespasmo o broncoespasmo"], ["s5_incidentes_accidentes_broncoaspiracion", "broncoaspiración"],
      ["s5_incidentes_accidentes_reaccion_alergica_anafilaxia", "reacción alérgica o anafilaxia"], ["s5_incidentes_accidentes_reaccion_transfusional", "reacción transfusional"],
      ["s5_incidentes_accidentes_toxicidad_sistemica_por_anes", "toxicidad sistémica por anestésico local"], ["s5_incidentes_accidentes_bloqueo_neuroaxial_alto_tota", "bloqueo neuroaxial alto o total"],
      ["s5_incidentes_accidentes_hipotermia_36_c", "hipotermia (< 36 °C)"], ["s5_incidentes_accidentes_lesion_ocular_por_posicion", "lesión ocular o por posición"],
      ["s5_incidentes_accidentes_despertar_intraoperatorio", "despertar intraoperatorio"], ["s5_incidentes_accidentes_paro_cardiorrespiratorio", "paro cardiorrespiratorio"],
      ["s5_incidentes_accidentes_otro", "otro"]]);
    if (inc.length) tr.push("Incidentes o accidentes: " + y(inc));
    else if (c("s5_incidentes_accidentes_ninguno")) tr.push("Sin incidentes ni accidentes atribuibles a la anestesia");
    for (let r = 1; r <= 3; r++) {
      const k = (i) => t(`evt_r${r}_c${i}`);
      if (![1, 2, 3, 4, 5, 6].some((i) => k(i))) continue;
      let s = (k(2) || "Evento") + (k(1) ? " a las " + k(1) : "");
      const d = [];
      if (k(3)) d.push("tratamiento: " + k(3));
      if (k(4)) d.push("resolución: " + k(4));
      if (k(5)) d.push("signos vitales después: " + k(5));
      if (k(6)) d.push("vigilancia indicada: " + k(6));
      tr.push(s + (d.length ? "; " + d.join("; ") : ""));
    }
    if (t("s5_descripcion_del_evento_causa")) tr.push(t("s5_descripcion_del_evento_causa"));
    P(frases(...tr), "Transanestésico");

    // Paro cardiorrespiratorio (Utstein)
    const PR = "sparo_cardiorrespiratorio_lle_";
    if (seccionLlena(PR) || [1, 2, 3, 4, 5, 6, 7, 8].some((r) => [1, 2, 3, 4, 5, 6].some((i) => t(`rcp_r${r}_c${i}`)))) {
      const p = [];
      const enc = [];
      if (t(PR + "hora_de_inicio")) enc.push("hora de inicio " + t(PR + "hora_de_inicio"));
      if (t(PR + "ritmo_inicial")) enc.push("ritmo inicial " + t(PR + "ritmo_inicial"));
      if (t(PR + "hora_de_retorno_de_circulaci")) enc.push("retorno de la circulación a las " + t(PR + "hora_de_retorno_de_circulaci"));
      if (t(PR + "hora_de_suspension_de_maniob")) enc.push("suspensión de maniobras a las " + t(PR + "hora_de_suspension_de_maniob"));
      if (t(PR + "dirigio_la_reanimacion_nombr")) enc.push("dirigió la reanimación " + t(PR + "dirigio_la_reanimacion_nombr"));
      p.push("Paro cardiorrespiratorio" + (enc.length ? ": " + enc.join(", ") : ""));
      for (let r = 1; r <= 8; r++) {
        const k = (i) => t(`rcp_r${r}_c${i}`);
        if (![1, 2, 3, 4, 5, 6].some((i) => k(i))) continue;
        const d = [k(1) && k(1) + " h", k(2) && "ritmo " + k(2), k(3), k(4) && "dosis " + k(4), k(5) && "vía " + k(5), k(6) && "respuesta: " + k(6)].filter(Boolean);
        p.push(d.join(", "));
      }
      const cs = pick([["hipoxia", "hipoxia"], ["hipovolemia", "hipovolemia"], ["acidosis", "acidosis"], ["hipo_hiperkalemia", "hipo o hiperkalemia"],
        ["hipotermia", "hipotermia"], ["neumotorax_a_tension", "neumotórax a tensión"], ["taponamiento_cardiaco", "taponamiento cardiaco"],
        ["toxicos_farmacos", "tóxicos o fármacos"], ["trombosis_pulmonar", "trombosis pulmonar"], ["trombosis_coronaria", "trombosis coronaria"]]
        .map(([n, l]) => [PR + "causas_reversibles_revisadas_" + n, l]));
      if (cs.length) p.push("Causas reversibles revisadas: " + y(cs));
      if (t(PR + "causa_probable")) p.push("Causa probable: " + t(PR + "causa_probable"));
      if (t(PR + "estado_neurologico_y_hemodin")) p.push("Estado tras el retorno de la circulación y destino: " + t(PR + "estado_neurologico_y_hemodin"));
      if (t(PR + "notificacion_al_cirujano_nom")) p.push("Notificación al cirujano: " + t(PR + "notificacion_al_cirujano_nom"));
      if (t(PR + "notificacion_al_familiar_nom")) p.push("Notificación al familiar: " + t(PR + "notificacion_al_familiar_nom"));
      P(frases(...p), "Paro cardiorrespiratorio");
    }

    // ------------------------------------------------------------ 7. Líquidos (la unidad narra líquidos antes que medicación)
    const lq = [];
    const ingr = [];
    if (t("s7_cristaloides_tipo_ml")) ingr.push("cristaloides " + t("s7_cristaloides_tipo_ml") + (/\d$/.test(t("s7_cristaloides_tipo_ml")) ? " ml" : ""));
    if (t("s7_coloides_ml")) ingr.push("coloides " + u(t("s7_coloides_ml"), "ml"));
    if (t("s7_concentrado_eritrocitario_un")) ingr.push("concentrado eritrocitario " + t("s7_concentrado_eritrocitario_un"));
    if (t("s7_plasma_fresco_unidades_ml")) ingr.push("plasma fresco " + t("s7_plasma_fresco_unidades_ml"));
    if (t("s7_plaquetas_crioprecipitado_un")) ingr.push("plaquetas / crioprecipitado " + t("s7_plaquetas_crioprecipitado_un"));
    if (ingr.length) lq.push(cap(ingr.join(", ")));
    const met = pick([["s7_metodo_de_estimacion_del_san_aspirador_menos_irrigacion", "aspirador menos irrigación"], ["s7_metodo_de_estimacion_del_san_conteo_de_gasas_y_compresas", "conteo de gasas y compresas"],
      ["s7_metodo_de_estimacion_del_san_visual", "visual"], ["s7_metodo_de_estimacion_del_san_otro", "otro"]]);
    const conc = c("s7_sangrado_concordado_con_ciru_si") ? "concordado con cirujano y enfermería" : c("s7_sangrado_concordado_con_ciru_no") ? "no concordado con cirujano y enfermería" : "";
    if (t("s7_sangrado_estimado_ml") || met.length || conc) {
      let s = "Sangrado estimado" + (t("s7_sangrado_estimado_ml") ? ": " + u(t("s7_sangrado_estimado_ml"), "ml") : "");
      const q = [met.length && "método: " + y(met), conc].filter(Boolean);
      if (q.length) s += " (" + q.join("; ") + ")";
      lq.push(s);
    }
    if (t("s7_otro_metodo_cifra_de_cada_se")) lq.push("Otro método o cifra de cada servicio: " + t("s7_otro_metodo_cifra_de_cada_se"));
    if (t("s7_diuresis_ml")) lq.push("Diuresis: " + u(t("s7_diuresis_ml"), "ml"));
    if (t("s7_otras_perdidas_ml")) lq.push("Otras pérdidas: " + u(t("s7_otras_perdidas_ml"), "ml"));
    const tot = [t("s7_total_ingresos_ml") && "ingresos totales " + u(t("s7_total_ingresos_ml"), "ml"), t("s7_total_egresos_ml") && "egresos totales " + u(t("s7_total_egresos_ml"), "ml"),
      t("s7_balance_ml") && "balance " + u(t("s7_balance_ml"), "ml")].filter(Boolean);
    if (tot.length) lq.push(cap(tot.join(", ")));
    const est = pick([["s7_estrategia_de_fluidoterapia_por_balance", "por balance"], ["s7_estrategia_de_fluidoterapia_ritmo_fijo_ml_kg_h", "ritmo fijo (ml/kg/h)"],
      ["s7_estrategia_de_fluidoterapia_guiada_por_metas_dinamicas", "guiada por metas dinámicas"]]);
    if (est.length || t("s7_metas_de_fluidoterapia_p_ej_")) lq.push("Estrategia de fluidoterapia" + (est.length ? " " + y(est) : "") + (t("s7_metas_de_fluidoterapia_p_ej_") ? (est.length ? "; metas: " : ": metas ") + t("s7_metas_de_fluidoterapia_p_ej_") : ""));
    P(frases(...lq), "Líquidos");

    // ------------------------------------------------------------ 6. Medicación
    const meds = [];
    for (let r = 1; r <= 4; r++) {
      for (const base of [0, 4]) {
        const k = (i) => t(`med_r${r}_c${base + i}`);
        if (![1, 2, 3, 4].some((i) => k(i))) continue;
        meds.push([k(1), k(2), k(3) && "vía " + k(3), k(4) && "a las " + k(4)].filter(Boolean).join(" "));
      }
    }
    if (meds.length) P(punto(meds.join("; ")), "Medicación");

    // ------------------------------------------------------------ 8. Término
    const te = [];
    if (seccionLlena("s8_") || t("s2_duracion_de_la_anestesia_min") || t("s2_duracion_de_la_cirugia_min")) {
      const dur = [t("s2_duracion_de_la_anestesia_min") && "duración de la anestesia " + u(t("s2_duracion_de_la_anestesia_min"), "min"),
        t("s2_duracion_de_la_cirugia_min") && "duración de la cirugía " + u(t("s2_duracion_de_la_cirugia_min"), "min")].filter(Boolean);
      te.push("Termina procedimiento anestésico-quirúrgico" + (dur.length ? "; " + dur.join(", ") : ""));
    }
    if (c("s8_reversion_farmacologica_si") || t("s8_farmaco_s_dosis_y_hora_p_ej_")) te.push("Reversión farmacológica" + (t("s8_farmaco_s_dosis_y_hora_p_ej_") ? " con " + t("s8_farmaco_s_dosis_y_hora_p_ej_") : ""));
    else if (c("s8_reversion_farmacologica_no")) te.push("Sin reversión farmacológica");
    const tof = t("s8_cociente_tof_antes_de_extuba");
    if (c("s8_monitoreo_neuromuscular_cuantitativo_aductor_del_pul")) te.push("Monitoreo neuromuscular cuantitativo en aductor del pulgar" + (tof ? ", con cociente TOF de " + tof + " antes de extubar" : ""));
    else if (c("s8_monitoreo_neuromuscular_cualitativo")) te.push("Monitoreo neuromuscular cualitativo" + (tof ? "; cociente TOF antes de extubar: " + tof : ""));
    else if (tof) te.push("Cociente TOF antes de extubar: " + tof);
    if (c("s8_monitoreo_neuromuscular_no_se_uso_bloqueador_neuromu")) te.push("No se usó bloqueador neuromuscular");
    if (c("s8_monitoreo_neuromuscular_no_se_monitorizo")) te.push("No se monitorizó la función neuromuscular");
    if (c("s8_extubacion_sale_intubado")) te.push("Sale intubado");
    else {
      const asp = c("s8_extubacion_previa_aspiracion_gentil_de_"), desp = c("s8_extubacion_paciente_despierto"),
        prof = c("s8_extubacion_extubacion_profunda_bajo_ane"), sga = c("s8_extubacion_retiro_de_dispositivo_suprag");
      if (asp || desp || prof || sga) {
        let s = (asp ? "previa aspiración gentil de secreciones, " : "") + (sga ? "se retira dispositivo supraglótico" : "se extuba");
        if (desp) s += " con paciente despierto";
        if (prof) s += " bajo anestesia (extubación profunda)";
        te.push(s);
      }
    }
    if (t("s8_complicaciones_en_la_emersio")) te.push("Complicaciones en la emersión: " + t("s8_complicaciones_en_la_emersio"));
    if (t("s8_retiro_de_cateter_epidural_a")) te.push("Retiro de catéter epidural al terminar: " + t("s8_retiro_de_cateter_epidural_a"));
    P(frases(...te), "Término");

    // ------------------------------------------------------------ 9. Pasa a
    const pa = [];
    const dest = pick([["s9_pasa_a_unidad_de_cuidados_postanest", "unidad de cuidados postanestésicos"], ["s9_pasa_a_hospitalizacion_paso_directo", "hospitalización (paso directo)"],
      ["s9_pasa_a_terapia_intensiva", "terapia intensiva"]]);
    if (t("s9_especificar_otro")) dest.push(t("s9_especificar_otro")); else if (c("s9_pasa_a_otro")) dest.push("otro destino");
    const sv = [];
    if (t("s9_ta_mmhg")) sv.push("TA " + u(t("s9_ta_mmhg"), "mmHg"));
    if (t("s9_fc_lpm")) sv.push("FC " + u(t("s9_fc_lpm"), "lpm"));
    if (t("s9_fr_rpm")) sv.push("FR " + u(t("s9_fr_rpm"), "rpm"));
    if (t("s9_spo2")) sv.push("SpO2 " + u(t("s9_spo2"), "%"));
    if (t("s9_temp_c")) sv.push("temperatura " + u(t("s9_temp_c"), "°C"));
    const esc = [];
    if (t("s9_dolor_escala_10")) esc.push("dolor " + t("s9_dolor_escala_10"));
    if (t("s9_aldrete_10")) esc.push("Aldrete " + t("s9_aldrete_10"));
    if (t("s9_rass")) esc.push("RASS " + t("s9_rass"));
    if (t("s9_bromage_03")) esc.push("Bromage " + t("s9_bromage_03"));
    const vaE = pick([["s9_via_aerea_ventilacion_permeable_ventilacion_espont", "vía aérea permeable con ventilación espontánea"],
      ["s9_via_aerea_ventilacion_canula_orofaringea", "con cánula orofaríngea"], ["s9_via_aerea_ventilacion_intubado_solo_a_terapia_inte", "intubado"]]);
    if (c("s9_nausea_vomito_no")) vaE.push("sin náusea ni vómito"); else if (c("s9_nausea_vomito_si")) vaE.push("con náusea o vómito");
    const tras = c("s9_traslado_acompanado_por_anes_si") ? "acompañado por anestesiólogo con monitoreo y oxígeno" :
      c("s9_traslado_acompanado_por_anes_no") ? "sin acompañamiento de anestesiólogo con monitoreo y oxígeno" : "";
    if (dest.length || sv.length || esc.length || vaE.length || tras) {
      let s = dest.length ? "Pasa a " + y(dest) : "Al egreso de la sala de operaciones";
      if (tras) s += (dest.length ? ", " : " se traslada ") + tras;
      if (sv.length) s += ", con signos vitales de " + sv.join(", ");
      if (vaE.length) s += ", " + vaE.join(", ");
      if (esc.length) s += ", " + esc.join(", ");
      pa.push(s);
    }
    const crit = pick([["s9_criterios_de_salida_de_sala__cirugia_y_anestesia_concluid", "cirugía y anestesia concluidas"],
      ["s9_criterios_de_salida_de_sala__sin_sangrado_activo_anormal", "sin sangrado activo anormal"],
      ["s9_criterios_de_salida_de_sala__extubado_sin_insuficiencia_r", "extubado sin insuficiencia respiratoria"],
      ["s9_criterios_de_salida_de_sala__piel_circulacion_periferica_", "piel, circulación periférica y SpO2 normales para el paciente"],
      ["s9_criterios_de_salida_de_sala__signos_vitales_estables", "signos vitales estables"],
      ["s9_criterios_de_salida_de_sala__venoclisis_permeable_y_funci", "venoclisis permeable y funcionando"],
      ["s9_criterios_de_salida_de_sala__sondas_y_drenajes_fijos_y_fu", "sondas y drenajes fijos y funcionales"],
      ["s9_criterios_de_salida_de_sala__registro_anestesico_completo", "registro anestésico completo"],
      ["s9_criterios_de_salida_de_sala__aldrete_aceptable_respecto_a", "Aldrete aceptable respecto a su basal"]]);
    if (crit.length) pa.push((crit.length === 9 ? "Cumple los criterios de salida de sala (NOM-006 12.3.2): " : "Criterios de salida de sala cumplidos (NOM-006 12.3.2): ") + y(crit));
    if (t("s9_exploracion_neurologica_regi")) pa.push("Exploración neurológica: " + t("s9_exploracion_neurologica_regi"));
    const acc = pick([["s9_accesos_sondas_y_drenajes_co_venoso_periferico", "acceso venoso periférico"], ["s9_accesos_sondas_y_drenajes_co_venoso_central", "acceso venoso central"],
      ["s9_accesos_sondas_y_drenajes_co_linea_arterial", "línea arterial"], ["s9_accesos_sondas_y_drenajes_co_sonda_vesical", "sonda vesical"],
      ["s9_accesos_sondas_y_drenajes_co_drenajes", "drenajes"], ["s9_accesos_sondas_y_drenajes_co_cateter_analgesico", "catéter analgésico"]]);
    if (t("s9_otros")) acc.push(t("s9_otros"));
    if (acc.length) pa.push("Sale con " + y(acc));
    if (t("s9_si_pasa_directo_a_hospitaliz")) pa.push("Paso directo a hospitalización (NOM-006 12.7): " + t("s9_si_pasa_directo_a_hospitaliz"));
    P(frases(...pa), "Egreso de sala");

    // ------------------------------------------------------------ 10. Entrega
    const en = [];
    const info = pick([["s10_informacion_entregada_identificacion_y_alergias", "identificación y alergias"], ["s10_informacion_entregada_procedimiento_y_tecnica", "procedimiento y técnica"],
      ["s10_informacion_entregada_via_aerea_y_extubacion", "vía aérea y extubación"], ["s10_informacion_entregada_eventos_transanestesicos", "eventos transanestésicos"],
      ["s10_informacion_entregada_balance_y_sangrado", "balance y sangrado"], ["s10_informacion_entregada_analgesia_y_hora_del_ultimo_", "analgesia y hora del último opioide o bloqueador neuromuscular"],
      ["s10_informacion_entregada_nivel_de_bloqueo_y_cateteres", "nivel de bloqueo y catéteres"], ["s10_informacion_entregada_pendientes_y_datos_de_alarma", "pendientes y datos de alarma"]]);
    if (t("s10_recibe_enfermeria_o_medico_n") || info.length) {
      let s = "Se entrega" + (t("s10_recibe_enfermeria_o_medico_n") ? " a " + t("s10_recibe_enfermeria_o_medico_n") : " al paciente");
      if (info.length) s += ", informando " + y(info);
      en.push(s);
    }
    if (t("s10_hora_de_ingreso_a_recuperaci")) en.push("Hora de ingreso a recuperación: " + t("s10_hora_de_ingreso_a_recuperaci"));
    if (t("s10_firma_de_quien_recibe")) en.push("Firma de quien recibe: " + t("s10_firma_de_quien_recibe"));
    P(frases(...en), "Entrega");

    // ------------------------------------------------------------ 11. Indicaciones numeradas
    const ind = [];
    if (c("s11_evento_1_monitoreo_continuo")) ind.push("Monitoreo continuo.");
    if (t("s11_o2_por_puntas_nasales_mascar")) ind.push(punto("Oxígeno por " + t("s11_o2_por_puntas_nasales_mascar")));
    else if (c("s11_evento_2_o2_suplementario_anotar_vi")) ind.push("Oxígeno suplementario.");
    if (c("s11_evento_3_vigilar_datos_de_sangrado")) ind.push("Vigilar datos de sangrado.");
    if (c("s11_evento_4_vigilar_datos_de_toxicidad")) ind.push("Vigilar datos de toxicidad por anestésicos locales.");
    if (c("s11_evento_5_vigilar_nivel_sensitivo_y_")) ind.push("Vigilar nivel sensitivo y motor (Bromage).");
    if (c("s11_evento_6_vigilar_sedacion_y_frecuen")) ind.push("Vigilar sedación y frecuencia respiratoria tras opioides.");
    if (c("s11_evento_7_avisar_a_anestesiologia_si")) ind.push("Avisar a anestesiología si el bloqueo motor no remite en el tiempo esperado o reaparece.");
    if (t("s11_retiro_de_cateter_neuroaxial")) ind.push(punto("Retiro de catéter neuroaxial: " + t("s11_retiro_de_cateter_neuroaxial")));
    if (t("s11_analgesia_esquema_multimodal")) ind.push(punto("Analgesia: " + t("s11_analgesia_esquema_multimodal").replace(/\s*\n+\s*/g, "; ")));
    if (t("s11_otras_indicaciones_antiemeti")) t("s11_otras_indicaciones_antiemeti").split(/\n+/).map((x) => x.trim().replace(/^\d+[.\-)]+\s*/, "")).filter(Boolean).forEach((x) => ind.push(punto(x)));
    if (c("s11_evento_8_avisar_a_anestesiologia_an")) ind.push("Avisar a anestesiología ante datos de alarma.");
    if (ind.length) nota.parrafos.push({ etiqueta: "Indicaciones", lista: ind });

    // ------------------------------------------------------------ 14. Responsables
    const fi = [];
    if (c("s14_evento_las_duraciones_las_horas_ano")) fi.push("Las duraciones, las horas anotadas, el nivel de punción, los fármacos, el sangrado y los eventos de esta nota coinciden con el registro anestésico.");
    const firma = firmaTexto("firma1_nombre_2", "firma1_cedula_profesional_2", "firma1_cedula_de_especialidad_2", "firma1_fecha_y_hora_2");
    if (firma) fi.push(firma);
    if (fi.length) nota.parrafos.push({ etiqueta: "", texto: fi.join(" "), firma: !!firma });

    function firmaTexto(n, cp, ce, fh) {
      const d = [];
      if (t(n)) d.push(t(n));
      if (t(cp)) d.push("cédula profesional " + t(cp));
      if (t(ce)) d.push("cédula de especialidad " + t(ce));
      if (t(fh)) d.push("fecha y hora " + t(fh));
      return d.length ? punto("Anestesiólogo: " + d.join(", ")) : "";
    }

    if (nota.parrafos.length) bloques.push(nota);

    // ------------------------------------------------------------ 12. Nota de egreso de recuperación (aparte)
    const rec = { titulo: "NOTA DE EGRESO DE RECUPERACIÓN", parrafos: [] };
    const R = (texto, etiqueta) => { if (texto && texto.trim()) rec.parrafos.push({ etiqueta: etiqueta || "", texto: texto.trim() }); };
    const scoreLleno = (id) => window.CAMPOS.some((n) => n.startsWith(id + "_") && t(n) !== "");
    const svLleno = [1, 2, 3, 4, 5].some((r) => [...Array(10).keys()].some((i) => t(`sv_r${r}_c${i + 1}`)));
    if (seccionLlena("s12_") || scoreLleno("ald") || scoreLleno("bro") || scoreLleno("pad") || svLleno || alguno(["firma1_nombre", "firma1_cedula_profesional", "firma1_cedula_de_especialidad", "firma1_fecha_y_hora"])) {
      const idp = [t("s1_nombre_completo_del_paciente") && "Paciente: " + t("s1_nombre_completo_del_paciente"),
        t("s1_fecha_de_nacimiento") && "fecha de nacimiento: " + t("s1_fecha_de_nacimiento"),
        t("s1_no_de_expediente") && "expediente: " + t("s1_no_de_expediente"), t("s1_fecha_dd_mm_aaaa") && "fecha: " + t("s1_fecha_dd_mm_aaaa")].filter(Boolean);
      R(punto(idp.join(", ")));
      const cols = [["ingreso", "ingreso"], ["15_min", "15 min"], ["30_min", "30 min"], ["60_min", "60 min"], ["egreso", "egreso"]];
      const ald = cols.map(([k, l]) => { const v = t("ald_total_" + k); return v ? l + " " + v : ""; }).filter(Boolean);
      if (ald.length) R(punto("Aldrete: " + ald.join(", ")));
      const bro = cols.map(([k, l]) => { const v = t("bro_bromage_" + k); return v ? l + " " + v : ""; }).filter(Boolean);
      if (bro.length) R(punto("Bromage: " + bro.join(", ")));
      const heads = ["TA", "FC", "FR", "SpO2", "temperatura", "dolor", "NVPO", "nivel sensitivo", "RASS"];
      const svs = [];
      for (let r = 1; r <= 5; r++) {
        const vals = heads.map((h, i) => { const v = t(`sv_r${r}_c${i + 2}`); return v ? h + " " + v : ""; }).filter(Boolean);
        const tm = t(`sv_r${r}_c1`);
        if (tm || vals.length) svs.push((tm ? tm + ": " : "") + vals.join(", "));
      }
      if (svs.length) R(punto("Signos vitales en recuperación: " + svs.join("; ")));
      if (t("pad_total_egreso")) R(punto("PADSS al egreso: " + t("pad_total_egreso")));
      const ce = pick([["s12_criterios_cumplidos_al_egres_aldrete_9", "Aldrete ≥ 9"], ["s12_criterios_cumplidos_al_egres_bromage_1", "Bromage ≤ 1"],
        ["s12_criterios_cumplidos_al_egres_dolor_3_o_controlado", "dolor ≤ 3 o controlado"], ["s12_criterios_cumplidos_al_egres_sin_nvpo", "sin NVPO"],
        ["s12_criterios_cumplidos_al_egres_sin_sangrado_activo", "sin sangrado activo"], ["s12_criterios_cumplidos_al_egres_temperatura_36_c", "temperatura ≥ 36 °C"],
        ["s12_criterios_cumplidos_al_egres_miccion_si_aplica", "micción"], ["s12_criterios_cumplidos_al_egres_padss_9_ambulatorio", "PADSS ≥ 9"],
        ["s12_criterios_cumplidos_al_egres_exploracion_neurologica_docu", "exploración neurológica documentada"],
        ["s12_criterios_cumplidos_al_egres_nota_postquirurgica_y_plan_p", "nota postquirúrgica y plan postoperatorio en el expediente"]]);
      if (ce.length) R(punto("Criterios cumplidos al egreso: " + y(ce)));
      if (c("s12_tamizaje_de_delirium_65_anos_positivo") || t("s12_conducta_si_es_positivo")) R(punto("Tamizaje de delirium positivo" + (t("s12_conducta_si_es_positivo") ? "; conducta: " + t("s12_conducta_si_es_positivo") : "")));
      else if (c("s12_tamizaje_de_delirium_65_anos_negativo")) R("Tamizaje de delirium negativo.");
      else if (c("s12_tamizaje_de_delirium_65_anos_no_aplica")) R("Tamizaje de delirium: no aplica.");
      const amb = pick([["s12_ambulatorio_entregado_por_es_datos_de_alarma", "datos de alarma"], ["s12_ambulatorio_entregado_por_es_telefono_de_contacto_24_h", "teléfono de contacto 24 h"],
        ["s12_ambulatorio_entregado_por_es_analgesia_en_casa", "analgesia en casa"], ["s12_ambulatorio_entregado_por_es_orientacion_sobre_lactancia_", "orientación sobre lactancia"]]);
      if (amb.length) R(punto("Se entregan por escrito al acompañante adulto: " + y(amb)));
      if (c("s12_via_aerea_dificil_alerta_esc_si_entregada_al_paciente")) R("Se entrega al paciente alerta escrita de vía aérea difícil para futuras anestesias.");
      else if (c("s12_via_aerea_dificil_alerta_esc_no_aplica")) R("Alerta escrita de vía aérea difícil: no aplica.");
      if (c("s12_bloqueo_motor_o_sensitivo_re_si") || t("s12_si_persiste_nivel_bromage_ho")) R(punto("Bloqueo motor o sensitivo residual al egreso" + (t("s12_si_persiste_nivel_bromage_ho") ? ": " + t("s12_si_persiste_nivel_bromage_ho") : "")));
      else if (c("s12_bloqueo_motor_o_sensitivo_re_no")) R("Sin bloqueo motor ni sensitivo residual al egreso.");
      const de = pick([["s12_destino_hospitalizacion", "hospitalización"], ["s12_destino_terapia_intensiva", "terapia intensiva"], ["s12_destino_domicilio", "domicilio"]]);
      if (t("s12_especificar_otro")) de.push(t("s12_especificar_otro")); else if (c("s12_destino_otro")) de.push("otro destino");
      const eg = [t("s12_hora_de_egreso_de_recuperaci") && "Egresa de recuperación a las " + t("s12_hora_de_egreso_de_recuperaci"),
        t("s12_tiempo_de_estancia") && "tiempo de estancia " + t("s12_tiempo_de_estancia"), de.length && "destino: " + y(de)].filter(Boolean);
      if (eg.length) R(punto(cap(eg.join(", "))));
      if (t("s12_resumen_de_la_evolucion_en_r")) R(punto(t("s12_resumen_de_la_evolucion_en_r")));
      const f12 = firmaTexto("firma1_nombre", "firma1_cedula_profesional", "firma1_cedula_de_especialidad", "firma1_fecha_y_hora");
      if (f12) rec.parrafos.push({ etiqueta: "", texto: f12.replace(/^Anestesiólogo:/, "Anestesiólogo que autoriza el egreso:"), firma: true });
      if (rec.parrafos.length) bloques.push(rec);
    }

    // ------------------------------------------------------------ 13. Seguimiento (aparte)
    if (seccionLlena("s13_")) {
      const seg = { titulo: "VALORACIÓN POSTANESTÉSICA DE SEGUIMIENTO", parrafos: [] };
      const S = [];
      if (t("s13_fecha_y_hora")) S.push("Fecha y hora: " + t("s13_fecha_y_hora"));
      if (c("s13_complicaciones_o_quejas_rela_si")) S.push("Con complicaciones o quejas relacionadas con la anestesia");
      else if (c("s13_complicaciones_o_quejas_rela_no")) S.push("Sin complicaciones ni quejas relacionadas con la anestesia");
      if (c("s13_cefalea_postpuncion_si")) S.push("Con cefalea postpunción"); else if (c("s13_cefalea_postpuncion_no")) S.push("Sin cefalea postpunción");
      if (c("s13_remision_completa_del_bloque_si")) S.push("Remisión completa del bloqueo motor y sensitivo");
      else if (c("s13_remision_completa_del_bloque_no")) S.push("Sin remisión completa del bloqueo motor y sensitivo");
      if (t("s13_hora_de_remision_conducta_si")) S.push("Hora de remisión o conducta: " + t("s13_hora_de_remision_conducta_si"));
      if (t("s13_hallazgos_funcion_respirator")) S.push(t("s13_hallazgos_funcion_respirator"));
      if (S.length) seg.parrafos.push({ etiqueta: "", texto: frases(...S) });
      const v = [t("s13_valoro_nombre_completo_cedul"), t("s13_firma") && "firma: " + t("s13_firma")].filter(Boolean);
      if (v.length) seg.parrafos.push({ etiqueta: "", texto: punto("Valoró: " + v.join(", ")), firma: true });
      bloques.push(seg);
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
