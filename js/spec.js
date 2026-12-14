window.SPEC = [
 {
  "t": "section",
  "title": "1. Identificación del paciente y de la nota",
  "src": "NOM-004 5.9, 5.10; AESP 1"
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "Unidad médica / Hospital",
    "w": 3,
    "name": "s1_unidad_medica_hospital"
   },
   {
    "k": "text",
    "label": "Servicio / Quirófano No.",
    "w": 1.4,
    "name": "s1_servicio_quirofano_no"
   },
   {
    "k": "text",
    "label": "Fecha (dd/mm/aaaa)",
    "w": 1.1,
    "name": "s1_fecha_dd_mm_aaaa"
   },
   {
    "k": "text",
    "label": "Hora de elaboración",
    "w": 0.9,
    "name": "s1_hora_de_elaboracion"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "Nombre completo del paciente",
    "w": 3.2,
    "name": "s1_nombre_completo_del_paciente"
   },
   {
    "k": "text",
    "label": "No. de expediente",
    "w": 1.3,
    "name": "s1_no_de_expediente"
   },
   {
    "k": "text",
    "label": "Fecha de nacimiento",
    "w": 1.1,
    "name": "s1_fecha_de_nacimiento"
   },
   {
    "k": "text",
    "label": "Edad",
    "w": 0.6,
    "name": "s1_edad"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Sexo",
    "w": 1.1,
    "opts": [
     {
      "label": "Mujer",
      "name": "s1_sexo_mujer"
     },
     {
      "label": "Hombre",
      "name": "s1_sexo_hombre"
     }
    ]
   },
   {
    "k": "text",
    "label": "Cama",
    "w": 0.4,
    "name": "s1_cama"
   },
   {
    "k": "text",
    "label": "Peso (kg)",
    "w": 0.45,
    "name": "s1_peso_kg"
   },
   {
    "k": "text",
    "label": "Talla (cm)",
    "w": 0.45,
    "name": "s1_talla_cm"
   },
   {
    "k": "text",
    "label": "IMC",
    "w": 0.35,
    "name": "s1_imc"
   },
   {
    "k": "text",
    "label": "Alergias",
    "w": 3.45,
    "name": "s1_alergias"
   }
  ]
 },
 {
  "t": "section",
  "title": "2. Datos del procedimiento",
  "src": "NOM-006 11.1, 12.5; NOM-004 8.7"
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "Diagnóstico preoperatorio",
    "w": 1,
    "name": "s2_diagnostico_preoperatorio"
   },
   {
    "k": "text",
    "label": "Diagnóstico postoperatorio",
    "w": 1,
    "name": "s2_diagnostico_postoperatorio"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "Cirugía / procedimiento realizado",
    "w": 3.85,
    "name": "s2_cirugia_procedimiento_realiz"
   },
   {
    "k": "checks",
    "label": "Tipo",
    "w": 1.0,
    "opts": [
     {
      "label": "Programada",
      "name": "s2_tipo_programada"
     },
     {
      "label": "Urgencia",
      "name": "s2_tipo_urgencia"
     }
    ]
   },
   {
    "k": "checks",
    "label": "Atención",
    "w": 1.25,
    "opts": [
     {
      "label": "Hospitalización",
      "name": "s2_atencion_hospitalizacion"
     },
     {
      "label": "Ambulatoria",
      "name": "s2_atencion_ambulatoria"
     }
    ]
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "Cirujano responsable",
    "w": 1,
    "name": "s2_cirujano_responsable"
   },
   {
    "k": "text",
    "label": "Anestesiólogo(s) responsable(s)",
    "w": 1,
    "name": "s2_anestesiologo_s_responsable_"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Estado físico ASA",
    "w": 1.7,
    "opts": [
     {
      "label": "I",
      "name": "s2_estado_fisico_asa_i"
     },
     {
      "label": "II",
      "name": "s2_estado_fisico_asa_ii"
     },
     {
      "label": "III",
      "name": "s2_estado_fisico_asa_iii"
     },
     {
      "label": "IV",
      "name": "s2_estado_fisico_asa_iv"
     },
     {
      "label": "V",
      "name": "s2_estado_fisico_asa_v"
     },
     {
      "label": "VI",
      "name": "s2_estado_fisico_asa_vi"
     },
     {
      "label": "E",
      "name": "s2_estado_fisico_asa_e"
     }
    ]
   },
   {
    "k": "text",
    "label": "Posición quirúrgica",
    "w": 2.2,
    "name": "s2_posicion_quirurgica"
   },
   {
    "k": "text",
    "label": "Ayuno (h)",
    "w": 0.4,
    "name": "s2_ayuno_h"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Documentos integrados al expediente",
    "w": 1,
    "opts": [
     {
      "label": "Valoración preanestésica",
      "name": "s2_documentos_integrados_al_exp_valoracion_preanestesica"
     },
     {
      "label": "Consentimiento informado específico para la anestesia, firmado",
      "name": "s2_documentos_integrados_al_exp_consentimiento_informado_esp"
     },
     {
      "label": "Lista de verificación de cirugía segura",
      "name": "s2_documentos_integrados_al_exp_lista_de_verificacion_de_cir"
     },
     {
      "label": "Registro de transfusión (si aplica)",
      "name": "s2_documentos_integrados_al_exp_registro_de_transfusion_si_a"
     }
    ]
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Isquemia por torniquete",
    "w": 1.6,
    "opts": [
     {
      "label": "No aplica",
      "name": "s2_isquemia_por_torniquete_no_aplica"
     },
     {
      "label": "Sí",
      "name": "s2_isquemia_por_torniquete_si"
     }
    ]
   },
   {
    "k": "text",
    "label": "Sitio",
    "w": 2.0,
    "name": "s2_sitio"
   },
   {
    "k": "text",
    "label": "Hora de inflado",
    "w": 0.65,
    "name": "s2_hora_de_inflado"
   },
   {
    "k": "text",
    "label": "Hora de desinflado",
    "w": 0.65,
    "name": "s2_hora_de_desinflado"
   },
   {
    "k": "text",
    "label": "Total (min)",
    "w": 0.5,
    "name": "s2_total_min"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "Duración de la anestesia (min)",
    "w": 1,
    "name": "s2_duracion_de_la_anestesia_min"
   },
   {
    "k": "text",
    "label": "Duración de la cirugía (min)",
    "w": 1,
    "name": "s2_duracion_de_la_cirugia_min"
   }
  ]
 },
 {
  "t": "section",
  "title": "3. Ingreso a sala y monitoreo",
  "src": "NOM-006 11.1; ASA Basic Monitoring; práctica de la unidad; MOCEBPASS C.4"
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "Sala No.",
    "w": 0.6,
    "name": "s3_sala_no"
   },
   {
    "k": "checks",
    "label": "Estado al ingreso",
    "w": 4.4,
    "opts": [
     {
      "label": "Consciente y orientado",
      "name": "s3_estado_al_ingreso_consciente_y_orientado"
     },
     {
      "label": "Ansioso",
      "name": "s3_estado_al_ingreso_ansioso"
     },
     {
      "label": "Confuso / desorientado",
      "name": "s3_estado_al_ingreso_confuso_desorientado"
     },
     {
      "label": "Con premedicación o sedación",
      "name": "s3_estado_al_ingreso_con_premedicacion_o_sedacion"
     },
     {
      "label": "Con dolor",
      "name": "s3_estado_al_ingreso_con_dolor"
     },
     {
      "label": "Déficit neurológico previo",
      "name": "s3_estado_al_ingreso_deficit_neurologico_previo"
     },
     {
      "label": "Intubado / ventilación mecánica",
      "name": "s3_estado_al_ingreso_intubado_ventilacion_mecanic"
     },
     {
      "label": "Con vasopresores o inotrópicos",
      "name": "s3_estado_al_ingreso_con_vasopresores_o_inotropic"
     },
     {
      "label": "Pálido / diaforético",
      "name": "s3_estado_al_ingreso_palido_diaforetico"
     },
     {
      "label": "Otro",
      "name": "s3_estado_al_ingreso_otro"
     }
    ]
   },
   {
    "k": "text",
    "label": "Especificar (dolor, déficit, otro)",
    "w": 1.0,
    "name": "s3_especificar_dolor_deficit_ot"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "TA inicial (mmHg)",
    "w": 0.8,
    "name": "s3_ta_inicial_mmhg"
   },
   {
    "k": "text",
    "label": "FC (lpm)",
    "w": 0.55,
    "name": "s3_fc_lpm"
   },
   {
    "k": "text",
    "label": "FR (rpm)",
    "w": 0.55,
    "name": "s3_fr_rpm"
   },
   {
    "k": "text",
    "label": "SpO2 (%)",
    "w": 0.55,
    "name": "s3_spo2"
   },
   {
    "k": "text",
    "label": "Temp. (°C)",
    "w": 0.55,
    "name": "s3_temp_c"
   },
   {
    "k": "text",
    "label": "Glasgow O/V/M (si aplica)",
    "w": 1.0,
    "name": "s3_glasgow_o_v_m_si_aplica"
   },
   {
    "k": "text",
    "label": "Ritmo ECG / agregados",
    "w": 2.6,
    "name": "s3_ritmo_ecg_agregados"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Monitoreo",
    "w": 3.6,
    "opts": [
     {
      "label": "PANI",
      "name": "s3_monitoreo_pani"
     },
     {
      "label": "ECG continuo, derivaciones: DII",
      "name": "s3_monitoreo_ecg_continuo_derivaciones_di"
     },
     {
      "label": "V5",
      "name": "s3_monitoreo_v5"
     },
     {
      "label": "Otra",
      "name": "s3_monitoreo_otra"
     },
     {
      "label": "Oximetría",
      "name": "s3_monitoreo_oximetria"
     },
     {
      "label": "Capnografía",
      "name": "s3_monitoreo_capnografia"
     },
     {
      "label": "Temperatura",
      "name": "s3_monitoreo_temperatura"
     },
     {
      "label": "Profundidad anestésica (BIS u otro)",
      "name": "s3_monitoreo_profundidad_anestesica_bis_u"
     },
     {
      "label": "Bloqueo neuromuscular (TOF)",
      "name": "s3_monitoreo_bloqueo_neuromuscular_tof"
     },
     {
      "label": "Presión invasiva / PVC",
      "name": "s3_monitoreo_presion_invasiva_pvc"
     },
     {
      "label": "Gasto urinario",
      "name": "s3_monitoreo_gasto_urinario"
     },
     {
      "label": "Analizador de gases",
      "name": "s3_monitoreo_analizador_de_gases"
     }
    ]
   },
   {
    "k": "text",
    "label": "Otra derivación",
    "w": 0.8,
    "name": "s3_otra_derivacion"
   },
   {
    "k": "checks",
    "label": "O2 suplementario (sin anestesia general)",
    "w": 1.8,
    "opts": [
     {
      "label": "No (aire ambiente)",
      "name": "s3_o2_suplementario_sin_anestes_no_aire_ambiente"
     },
     {
      "label": "Puntas nasales",
      "name": "s3_o2_suplementario_sin_anestes_puntas_nasales"
     },
     {
      "label": "Mascarilla simple",
      "name": "s3_o2_suplementario_sin_anestes_mascarilla_simple"
     },
     {
      "label": "Mascarilla con reservorio",
      "name": "s3_o2_suplementario_sin_anestes_mascarilla_con_reservorio"
     }
    ]
   },
   {
    "k": "text",
    "label": "O2 (L/min)",
    "w": 0.6,
    "name": "s3_o2_l_min"
   }
  ]
 },
 {
  "t": "section",
  "title": "4. Técnica anestésica",
  "src": "NOM-006 11.1, 11.2, 12.5; ASA Documentation; MOCEBPASS D.42, C.3"
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "General",
    "w": 1,
    "opts": [
     {
      "label": "Balanceada",
      "name": "s4_general_balanceada"
     },
     {
      "label": "Endovenosa total (TIVA)",
      "name": "s4_general_endovenosa_total_tiva"
     },
     {
      "label": "Inhalatoria",
      "name": "s4_general_inhalatoria"
     }
    ]
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Regional neuroaxial",
    "w": 1,
    "opts": [
     {
      "label": "Subaracnoidea",
      "name": "s4_regional_neuroaxial_subaracnoidea"
     },
     {
      "label": "Epidural",
      "name": "s4_regional_neuroaxial_epidural"
     },
     {
      "label": "Combinada subaracnoidea-epidural",
      "name": "s4_regional_neuroaxial_combinada_subaracnoidea_epid"
     },
     {
      "label": "Caudal",
      "name": "s4_regional_neuroaxial_caudal"
     }
    ]
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Otras",
    "w": 1,
    "opts": [
     {
      "label": "Bloqueo de nervio periférico / plexo / plano fascial",
      "name": "s4_otras_bloqueo_de_nervio_periferico"
     },
     {
      "label": "Cuidados anestésicos monitorizados",
      "name": "s4_otras_cuidados_anestesicos_monitor"
     },
     {
      "label": "Combinada (general + regional)",
      "name": "s4_otras_combinada_general_regional"
     }
    ]
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "¿Hubo cambio de técnica?",
    "w": 1.4,
    "opts": [
     {
      "label": "No",
      "name": "s4_hubo_cambio_de_tecnica_no"
     },
     {
      "label": "Sí",
      "name": "s4_hubo_cambio_de_tecnica_si"
     }
    ]
   },
   {
    "k": "text",
    "label": "Motivo del cambio",
    "w": 4,
    "name": "s4_motivo_del_cambio"
   }
  ]
 },
 {
  "t": "sub",
  "title": "4A. Anestesia general: inducción, vía aérea y mantenimiento (llenar si aplica)"
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Preoxigenación",
    "w": 4.2,
    "opts": [
     {
      "label": "Mascarilla facial",
      "name": "s4a_preoxigenacion_mascarilla_facial"
     },
     {
      "label": "Mascarilla con presión positiva (CPAP/VNI)",
      "name": "s4a_preoxigenacion_mascarilla_con_presion_posit"
     },
     {
      "label": "Puntas nasales de alto flujo",
      "name": "s4a_preoxigenacion_puntas_nasales_de_alto_flujo"
     },
     {
      "label": "Volumen corriente ≥ 3 min",
      "name": "s4a_preoxigenacion_volumen_corriente_3_min"
     },
     {
      "label": "8 respiraciones profundas",
      "name": "s4a_preoxigenacion_8_respiraciones_profundas"
     },
     {
      "label": "Cabecera elevada / rampa",
      "name": "s4a_preoxigenacion_cabecera_elevada_rampa"
     },
     {
      "label": "Oxigenación apneica",
      "name": "s4a_preoxigenacion_oxigenacion_apneica"
     }
    ]
   },
   {
    "k": "text",
    "label": "O2 (L/min)",
    "w": 0.6,
    "name": "s4a_o2_l_min"
   },
   {
    "k": "text",
    "label": "Duración (min)",
    "w": 0.7,
    "name": "s4a_duracion_min"
   },
   {
    "k": "text",
    "label": "O2 espirado alcanzado (%)",
    "w": 0.9,
    "name": "s4a_o2_espirado_alcanzado"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Inducción",
    "w": 2.8,
    "opts": [
     {
      "label": "Endovenosa",
      "name": "s4a_induccion_endovenosa"
     },
     {
      "label": "Inhalatoria",
      "name": "s4a_induccion_inhalatoria"
     },
     {
      "label": "Secuencia rápida",
      "name": "s4a_induccion_secuencia_rapida"
     },
     {
      "label": "Presión cricoidea",
      "name": "s4a_induccion_presion_cricoidea"
     }
    ]
   },
   {
    "k": "text",
    "label": "Fármacos de inducción y dosis",
    "w": 3.2,
    "name": "s4a_farmacos_de_induccion_y_dosi"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Laringoscopia",
    "w": 2.6,
    "opts": [
     {
      "label": "Directa",
      "name": "s4a_laringoscopia_directa"
     },
     {
      "label": "Videolaringoscopia",
      "name": "s4a_laringoscopia_videolaringoscopia"
     },
     {
      "label": "Fibrobroncoscopia",
      "name": "s4a_laringoscopia_fibrobroncoscopia"
     }
    ]
   },
   {
    "k": "checks",
    "label": "Coadyuvantes",
    "w": 2.4,
    "opts": [
     {
      "label": "Estilete",
      "name": "s4a_coadyuvantes_estilete"
     },
     {
      "label": "Bougie",
      "name": "s4a_coadyuvantes_bougie"
     },
     {
      "label": "Manipulación laríngea externa",
      "name": "s4a_coadyuvantes_manipulacion_laringea_extern"
     }
    ]
   },
   {
    "k": "text",
    "label": "Hoja / modelo de videolaringoscopio",
    "w": 1.4,
    "name": "s4a_hoja_modelo_de_videolaringos"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Ventilación con mascarilla (Han)",
    "w": 2.7,
    "opts": [
     {
      "label": "No se intentó",
      "name": "s4a_ventilacion_con_mascarilla_h_no_se_intento"
     },
     {
      "label": "1",
      "name": "s4a_ventilacion_con_mascarilla_h_1"
     },
     {
      "label": "2",
      "name": "s4a_ventilacion_con_mascarilla_h_2"
     },
     {
      "label": "3",
      "name": "s4a_ventilacion_con_mascarilla_h_3"
     },
     {
      "label": "4",
      "name": "s4a_ventilacion_con_mascarilla_h_4"
     }
    ]
   },
   {
    "k": "checks",
    "label": "Cormack-Lehane",
    "w": 1.6,
    "opts": [
     {
      "label": "I",
      "name": "s4a_cormack_lehane_i"
     },
     {
      "label": "II",
      "name": "s4a_cormack_lehane_ii"
     },
     {
      "label": "III",
      "name": "s4a_cormack_lehane_iii"
     },
     {
      "label": "IV",
      "name": "s4a_cormack_lehane_iv"
     }
    ]
   },
   {
    "k": "text",
    "label": "VIDIAC",
    "w": 0.5,
    "name": "s4a_vidiac"
   },
   {
    "k": "text",
    "label": "Intentos",
    "w": 0.5,
    "name": "s4a_intentos"
   },
   {
    "k": "checks",
    "label": "Vía aérea difícil",
    "w": 1.1,
    "opts": [
     {
      "label": "No",
      "name": "s4a_via_aerea_dificil_no"
     },
     {
      "label": "Sí",
      "name": "s4a_via_aerea_dificil_si"
     }
    ]
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Dispositivo",
    "w": 3.4,
    "opts": [
     {
      "label": "Orotraqueal",
      "name": "s4a_dispositivo_orotraqueal"
     },
     {
      "label": "Nasotraqueal",
      "name": "s4a_dispositivo_nasotraqueal"
     },
     {
      "label": "Supraglótico",
      "name": "s4a_dispositivo_supraglotico"
     },
     {
      "label": "Mascarilla facial",
      "name": "s4a_dispositivo_mascarilla_facial"
     },
     {
      "label": "Traqueostomía",
      "name": "s4a_dispositivo_traqueostomia"
     }
    ]
   },
   {
    "k": "text",
    "label": "Tipo y calibre (No.)",
    "w": 1.2,
    "name": "s4a_tipo_y_calibre_no"
   },
   {
    "k": "text",
    "label": "Fijación (cm)",
    "w": 0.7,
    "name": "s4a_fijacion_cm"
   },
   {
    "k": "text",
    "label": "Neumotaponamiento (cmH2O)",
    "w": 1.1,
    "name": "s4a_neumotaponamiento_cmh2o"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Colocación corroborada por",
    "w": 4,
    "opts": [
     {
      "label": "Capnografía con onda sostenida (≥ 7 respiraciones)",
      "name": "s4a_colocacion_corroborada_por_capnografia_con_onda_sosteni"
     },
     {
      "label": "Auscultación bilateral",
      "name": "s4a_colocacion_corroborada_por_auscultacion_bilateral"
     },
     {
      "label": "Expansión torácica bilateral",
      "name": "s4a_colocacion_corroborada_por_expansion_toracica_bilateral"
     },
     {
      "label": "Columna de vapor",
      "name": "s4a_colocacion_corroborada_por_columna_de_vapor"
     },
     {
      "label": "Ultrasonido",
      "name": "s4a_colocacion_corroborada_por_ultrasonido"
     },
     {
      "label": "Fibrobroncoscopia",
      "name": "s4a_colocacion_corroborada_por_fibrobroncoscopia"
     },
     {
      "label": "No se dispuso de capnografía",
      "name": "s4a_colocacion_corroborada_por_no_se_dispuso_de_capnografia"
     }
    ]
   },
   {
    "k": "text",
    "label": "Motivo (si no hubo capnografía)",
    "w": 1.2,
    "name": "s4a_motivo_si_no_hubo_capnografi"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Protección ocular y de puntos de presión verificada",
    "w": 2.2,
    "opts": [
     {
      "label": "Sí",
      "name": "s4a_proteccion_ocular_y_de_punto_si"
     },
     {
      "label": "No",
      "name": "s4a_proteccion_ocular_y_de_punto_no"
     }
    ]
   },
   {
    "k": "checks",
    "label": "Lesión dental o de mucosa",
    "w": 1.5,
    "opts": [
     {
      "label": "No",
      "name": "s4a_lesion_dental_o_de_mucosa_no"
     },
     {
      "label": "Sí",
      "name": "s4a_lesion_dental_o_de_mucosa_si"
     }
    ]
   },
   {
    "k": "text",
    "label": "Vía aérea difícil: dificultad encontrada y dispositivo o técnica que funcionó",
    "w": 2.4,
    "name": "s4a_via_aerea_dificil_dificultad"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "Modo (VCV, PCV, SIMV, PSV, otro)",
    "w": 1.5,
    "name": "s4a_modo_vcv_pcv_simv_psv_otro"
   },
   {
    "k": "text",
    "label": "Vt programado o espirado (ml)",
    "w": 1.25,
    "name": "s4a_vt_programado_o_espirado_ml"
   },
   {
    "k": "text",
    "label": "FR (rpm)",
    "w": 0.55,
    "name": "s4a_fr_rpm"
   },
   {
    "k": "text",
    "label": "PEEP",
    "w": 0.5,
    "name": "s4a_peep"
   },
   {
    "k": "text",
    "label": "P. inspiratoria / soporte (cmH2O)",
    "w": 1.3,
    "name": "s4a_p_inspiratoria_soporte_cmh2o"
   },
   {
    "k": "text",
    "label": "P. pico (cmH2O)",
    "w": 0.8,
    "name": "s4a_p_pico_cmh2o"
   },
   {
    "k": "text",
    "label": "I:E",
    "w": 0.45,
    "name": "s4a_i_e"
   },
   {
    "k": "text",
    "label": "FiO2 / flujo O2",
    "w": 0.8,
    "name": "s4a_fio2_flujo_o2"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "Mantenimiento: hipnótico y dosis (vol% o CAM; mg/kg/h o TCI: modelo y Ce)",
    "w": 2.4,
    "name": "s4a_mantenimiento_hipnotico_y_do"
   },
   {
    "k": "text",
    "label": "Analgesia: opioide, dosis total o Ce (o fármacos libres de opioides)",
    "w": 1.9,
    "name": "s4a_analgesia_opioide_dosis_tota"
   },
   {
    "k": "text",
    "label": "Bloqueador neuromuscular (bolos / infusión)",
    "w": 1.3,
    "name": "s4a_bloqueador_neuromuscular_bol"
   }
  ]
 },
 {
  "t": "sub",
  "title": "4B. Anestesia regional neuroaxial (llenar si aplica)"
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Posición",
    "w": 3.4,
    "opts": [
     {
      "label": "Sedente",
      "name": "s4b_posicion_sedente"
     },
     {
      "label": "Decúbito lateral der.",
      "name": "s4b_posicion_decubito_lateral_der"
     },
     {
      "label": "Decúbito lateral izq.",
      "name": "s4b_posicion_decubito_lateral_izq"
     },
     {
      "label": "Decúbito prono",
      "name": "s4b_posicion_decubito_prono"
     }
    ]
   },
   {
    "k": "checks",
    "label": "Paciente durante la punción",
    "w": 2.6,
    "opts": [
     {
      "label": "Despierto",
      "name": "s4b_paciente_durante_la_puncion_despierto"
     },
     {
      "label": "Sedación leve",
      "name": "s4b_paciente_durante_la_puncion_sedacion_leve"
     },
     {
      "label": "Anestesia general",
      "name": "s4b_paciente_durante_la_puncion_anestesia_general"
     }
    ]
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "",
    "w": 4,
    "opts": [
     {
      "label": "Técnica estéril completa (gorro, cubrebocas, guantes y campo estériles)",
      "name": "s4b_evento_tecnica_esteril_completa_gor"
     }
    ]
   },
   {
    "k": "checks",
    "label": "Abordaje",
    "w": 2,
    "opts": [
     {
      "label": "Medial",
      "name": "s4b_abordaje_medial"
     },
     {
      "label": "Paramedial",
      "name": "s4b_abordaje_paramedial"
     }
    ]
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "Antisepsia con",
    "w": 1.2,
    "name": "s4b_antisepsia_con"
   },
   {
    "k": "text",
    "label": "Aguja (tipo / calibre)",
    "w": 1.1,
    "name": "s4b_aguja_tipo_calibre"
   },
   {
    "k": "text",
    "label": "Intentos",
    "w": 0.5,
    "name": "s4b_intentos"
   },
   {
    "k": "text",
    "label": "Espacio intervertebral",
    "w": 0.9,
    "name": "s4b_espacio_intervertebral"
   },
   {
    "k": "text",
    "label": "Características del LCR / prueba de pérdida de resistencia",
    "w": 2.3,
    "name": "s4b_caracteristicas_del_lcr_prue"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "Anestésico local / concentración / dosis (mg) / volumen (ml) / vía (subaracnoidea o epidural)",
    "w": 3.0,
    "name": "s4b_anestesico_local_concentraci"
   },
   {
    "k": "text",
    "label": "Adyuvantes, dosis y vía",
    "w": 2.0,
    "name": "s4b_adyuvantes_dosis_y_via"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "Latencia (min)",
    "w": 0.6,
    "name": "s4b_latencia_min"
   },
   {
    "k": "text",
    "label": "Nivel sensitivo",
    "w": 0.6,
    "name": "s4b_nivel_sensitivo"
   },
   {
    "k": "checks",
    "label": "Catéter epidural",
    "w": 1.1,
    "opts": [
     {
      "label": "No",
      "name": "s4b_cateter_epidural_no"
     },
     {
      "label": "Sí",
      "name": "s4b_cateter_epidural_si"
     }
    ]
   },
   {
    "k": "text",
    "label": "Catéter: calibre / cm en espacio / marca en piel",
    "w": 2.15,
    "name": "s4b_cateter_calibre_cm_en_espaci"
   },
   {
    "k": "text",
    "label": "Dosis de prueba: fármaco, dosis y resultado",
    "w": 2.05,
    "name": "s4b_dosis_de_prueba_farmaco_dosi"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Seguridad",
    "w": 1,
    "opts": [
     {
      "label": "Pausa de seguridad con enfermería: paciente, procedimiento y sitio verificados",
      "name": "s4b_seguridad_pausa_de_seguridad_con_enfer"
     },
     {
      "label": "Aspiración negativa antes de inyectar",
      "name": "s4b_seguridad_aspiracion_negativa_antes_de"
     },
     {
      "label": "Inyección fraccionada",
      "name": "s4b_seguridad_inyeccion_fraccionada"
     }
    ]
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Eventos",
    "w": 1.8,
    "opts": [
     {
      "label": "Ninguno",
      "name": "s4b_eventos_ninguno"
     },
     {
      "label": "Parestesia",
      "name": "s4b_eventos_parestesia"
     },
     {
      "label": "Punción hemática",
      "name": "s4b_eventos_puncion_hematica"
     },
     {
      "label": "Punción dural accidental",
      "name": "s4b_eventos_puncion_dural_accidental"
     }
    ]
   },
   {
    "k": "text",
    "label": "Evento, dolor o parestesia: hora, descripción y conducta (se detuvo la inyección, se redirigió o se cambió de espacio)",
    "w": 4.2,
    "name": "s4b_evento_dolor_o_parestesia_ho"
   }
  ]
 },
 {
  "t": "sub",
  "title": "4C. Bloqueo de nervio periférico / plexo / plano fascial (llenar si aplica)"
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Seguridad",
    "w": 1,
    "opts": [
     {
      "label": "Pausa de seguridad con enfermería: paciente, sitio y lado marcados y verificados",
      "name": "s4c_seguridad_pausa_de_seguridad_con_enfer"
     },
     {
      "label": "Aspiración negativa antes de inyectar",
      "name": "s4c_seguridad_aspiracion_negativa_antes_de"
     },
     {
      "label": "Inyección fraccionada",
      "name": "s4c_seguridad_inyeccion_fraccionada"
     },
     {
      "label": "Técnica estéril completa",
      "name": "s4c_seguridad_tecnica_esteril_completa"
     }
    ]
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Guía",
    "w": 1.6,
    "opts": [
     {
      "label": "Ultrasonido (dispersión visualizada)",
      "name": "s4c_guia_ultrasonido_dispersion_visua"
     },
     {
      "label": "Referencias anatómicas",
      "name": "s4c_guia_referencias_anatomicas"
     }
    ]
   },
   {
    "k": "checks",
    "label": "Paciente durante el bloqueo",
    "w": 1.6,
    "opts": [
     {
      "label": "Despierto",
      "name": "s4c_paciente_durante_el_bloqueo_despierto"
     },
     {
      "label": "Sedación leve",
      "name": "s4c_paciente_durante_el_bloqueo_sedacion_leve"
     },
     {
      "label": "Anestesia general",
      "name": "s4c_paciente_durante_el_bloqueo_anestesia_general"
     }
    ]
   },
   {
    "k": "text",
    "label": "Posición del paciente y de la extremidad (p. ej., brazo en abducción)",
    "w": 2.8,
    "name": "s4c_posicion_del_paciente_y_de_l"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "Bloqueo(s) realizado(s) y lado (der., izq. o bilateral)",
    "w": 2.0,
    "name": "s4c_bloqueo_s_realizado_s_y_lado"
   },
   {
    "k": "text",
    "label": "Aguja",
    "w": 0.6,
    "name": "s4c_aguja"
   },
   {
    "k": "text",
    "label": "Anestésico local / concentración / volumen (ml)",
    "w": 2.0,
    "name": "s4c_anestesico_local_concentraci"
   },
   {
    "k": "text",
    "label": "Dosis total (mg y mg/kg)",
    "w": 1.0,
    "name": "s4c_dosis_total_mg_y_mg_kg"
   },
   {
    "k": "text",
    "label": "Adyuvantes",
    "w": 0.7,
    "name": "s4c_adyuvantes"
   },
   {
    "k": "text",
    "label": "Latencia",
    "w": 0.5,
    "name": "s4c_latencia"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Eventos",
    "w": 1.8,
    "opts": [
     {
      "label": "Ninguno",
      "name": "s4c_eventos_ninguno"
     },
     {
      "label": "Dolor / parestesia a la inyección",
      "name": "s4c_eventos_dolor_parestesia_a_la_inyecc"
     },
     {
      "label": "Resistencia alta a la inyección",
      "name": "s4c_eventos_resistencia_alta_a_la_inyecc"
     },
     {
      "label": "Aspiración hemática",
      "name": "s4c_eventos_aspiracion_hematica"
     }
    ]
   },
   {
    "k": "text",
    "label": "Hora y conducta ante el evento",
    "w": 3.4,
    "name": "s4c_hora_y_conducta_ante_el_even"
   }
  ]
 },
 {
  "t": "sub",
  "title": "Sedación complementaria del bloqueo neuroaxial o periférico (llenar si aplica)",
  "key": "SED",
  "web": true
 },
 {
  "t": "note",
  "text": "Apartado de la página web: se incluye en la narrativa, pero el PDF rellenable no tiene estos campos."
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "area",
    "label": "Fármacos de sedación y analgesia con dosis (bolos o infusión)",
    "w": 1,
    "lines": 2,
    "name": "web_sed_farmacos",
    "web": true
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Profundidad máxima (ASA)",
    "w": 3.1,
    "opts": [
     {
      "label": "Mínima",
      "name": "web_sed_profundidad_minima",
      "web": true
     },
     {
      "label": "Moderada",
      "name": "web_sed_profundidad_moderada",
      "web": true
     },
     {
      "label": "Profunda",
      "name": "web_sed_profundidad_profunda",
      "web": true
     }
    ]
   },
   {
    "k": "checks",
    "label": "Vía aérea",
    "w": 2.9,
    "opts": [
     {
      "label": "Ninguno",
      "name": "web_sed_via_aerea_ninguno",
      "web": true
     },
     {
      "label": "Cánula oro/nasofaríngea",
      "name": "web_sed_via_aerea_canula",
      "web": true
     },
     {
      "label": "Alto flujo",
      "name": "web_sed_via_aerea_alto_flujo",
      "web": true
     },
     {
      "label": "Ventilación con mascarilla",
      "name": "web_sed_via_aerea_mascarilla",
      "web": true
     }
    ]
   }
  ]
 },
 {
  "t": "sub",
  "title": "4D. Cuidados anestésicos monitorizados (llenar si aplica)"
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "Fármacos y dosis",
    "w": 1,
    "name": "s4d_farmacos_y_dosis"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Profundidad máxima (ASA)",
    "w": 3.1,
    "opts": [
     {
      "label": "Mínima",
      "name": "s4d_profundidad_maxima_asa_minima"
     },
     {
      "label": "Moderada",
      "name": "s4d_profundidad_maxima_asa_moderada"
     },
     {
      "label": "Profunda",
      "name": "s4d_profundidad_maxima_asa_profunda"
     },
     {
      "label": "Anestesia general (llene 4A)",
      "name": "s4d_profundidad_maxima_asa_anestesia_general_llene_4a"
     }
    ]
   },
   {
    "k": "checks",
    "label": "Vía aérea",
    "w": 2.9,
    "opts": [
     {
      "label": "Ninguno",
      "name": "s4d_via_aerea_ninguno"
     },
     {
      "label": "Cánula oro/nasofaríngea",
      "name": "s4d_via_aerea_canula_oro_nasofaringea"
     },
     {
      "label": "Alto flujo",
      "name": "s4d_via_aerea_alto_flujo"
     },
     {
      "label": "Ventilación con mascarilla",
      "name": "s4d_via_aerea_ventilacion_con_mascarilla"
     }
    ]
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "Anestésico local aplicado por el médico que realiza el procedimiento: fármaco, concentración, volumen (ml) y dosis total (mg y mg/kg)",
    "w": 1,
    "name": "s4d_anestesico_local_aplicado_po"
   }
  ]
 },
 {
  "t": "section",
  "title": "5. Transanestésico: evolución, incidentes y complicaciones",
  "src": "NOM-006 11.1, 12.5; ASA Documentation; MOCEBPASS C.4, D.11"
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "TAM (rango, mmHg)",
    "w": 0.8,
    "name": "s5_tam_rango_mmhg"
   },
   {
    "k": "text",
    "label": "FC (rango, lpm)",
    "w": 0.65,
    "name": "s5_fc_rango_lpm"
   },
   {
    "k": "text",
    "label": "FR (rango, rpm)",
    "w": 0.75,
    "name": "s5_fr_rango_rpm"
   },
   {
    "k": "text",
    "label": "SpO2 (rango, %)",
    "w": 0.7,
    "name": "s5_spo2_rango"
   },
   {
    "k": "text",
    "label": "EtCO2 (rango, mmHg)",
    "w": 1.0,
    "name": "s5_etco2_rango_mmhg"
   },
   {
    "k": "text",
    "label": "Ritmo ECG predominante",
    "w": 2.3,
    "name": "s5_ritmo_ecg_predominante"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Incidentes / accidentes",
    "w": 1,
    "opts": [
     {
      "label": "Ninguno",
      "name": "s5_incidentes_accidentes_ninguno"
     },
     {
      "label": "Hipotensión",
      "name": "s5_incidentes_accidentes_hipotension"
     },
     {
      "label": "Hipertensión",
      "name": "s5_incidentes_accidentes_hipertension"
     },
     {
      "label": "Bradicardia",
      "name": "s5_incidentes_accidentes_bradicardia"
     },
     {
      "label": "Arritmia",
      "name": "s5_incidentes_accidentes_arritmia"
     },
     {
      "label": "Cambios del ST / isquemia",
      "name": "s5_incidentes_accidentes_cambios_del_st_isquemia"
     },
     {
      "label": "Desaturación (SpO2 < 90%)",
      "name": "s5_incidentes_accidentes_desaturacion_spo2_90"
     },
     {
      "label": "Náusea / vómito",
      "name": "s5_incidentes_accidentes_nausea_vomito"
     },
     {
      "label": "Laringo / broncoespasmo",
      "name": "s5_incidentes_accidentes_laringo_broncoespasmo"
     },
     {
      "label": "Broncoaspiración",
      "name": "s5_incidentes_accidentes_broncoaspiracion"
     },
     {
      "label": "Reacción alérgica / anafilaxia",
      "name": "s5_incidentes_accidentes_reaccion_alergica_anafilaxia"
     },
     {
      "label": "Reacción transfusional",
      "name": "s5_incidentes_accidentes_reaccion_transfusional"
     },
     {
      "label": "Toxicidad sistémica por anestésico local",
      "name": "s5_incidentes_accidentes_toxicidad_sistemica_por_anes"
     },
     {
      "label": "Bloqueo neuroaxial alto / total",
      "name": "s5_incidentes_accidentes_bloqueo_neuroaxial_alto_tota"
     },
     {
      "label": "Hipotermia (< 36 °C)",
      "name": "s5_incidentes_accidentes_hipotermia_36_c"
     },
     {
      "label": "Lesión ocular / por posición",
      "name": "s5_incidentes_accidentes_lesion_ocular_por_posicion"
     },
     {
      "label": "Despertar intraoperatorio",
      "name": "s5_incidentes_accidentes_despertar_intraoperatorio"
     },
     {
      "label": "Paro cardiorrespiratorio",
      "name": "s5_incidentes_accidentes_paro_cardiorrespiratorio"
     },
     {
      "label": "Otro",
      "name": "s5_incidentes_accidentes_otro"
     }
    ]
   }
  ]
 },
 {
  "t": "note",
  "text": "Por cada evento anote hora de inicio, tratamiento con fármaco, dosis y vía, hora de resolución y respuesta. No escriba “sin complicaciones” si hubo algún evento."
 },
 {
  "t": "table",
  "id": "evt",
  "heads": [
   "Inicio",
   "Evento",
   "Tratamiento (fármaco, dosis, vía)",
   "Resolución",
   "Signos vitales después",
   "Vigilancia indicada"
  ],
  "w": [
   0.45,
   1.8,
   2.33,
   0.72,
   1.3,
   1.6
  ],
  "rows": [
   [
    "evt_r1_c1",
    "evt_r1_c2",
    "evt_r1_c3",
    "evt_r1_c4",
    "evt_r1_c5",
    "evt_r1_c6"
   ],
   [
    "evt_r2_c1",
    "evt_r2_c2",
    "evt_r2_c3",
    "evt_r2_c4",
    "evt_r2_c5",
    "evt_r2_c6"
   ],
   [
    "evt_r3_c1",
    "evt_r3_c2",
    "evt_r3_c3",
    "evt_r3_c4",
    "evt_r3_c5",
    "evt_r3_c6"
   ]
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "area",
    "label": "Descripción del evento, causa probable, notificación al cirujano o familiar y plan",
    "w": 1,
    "lines": 2,
    "name": "s5_descripcion_del_evento_causa"
   }
  ]
 },
 {
  "t": "sub",
  "title": "Paro cardiorrespiratorio (llenar si ocurrió; formato Utstein intrahospitalario)"
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "Hora de inicio",
    "w": 0.7,
    "name": "sparo_cardiorrespiratorio_lle_hora_de_inicio"
   },
   {
    "k": "text",
    "label": "Ritmo inicial",
    "w": 0.8,
    "name": "sparo_cardiorrespiratorio_lle_ritmo_inicial"
   },
   {
    "k": "text",
    "label": "Hora de retorno de circulación",
    "w": 1.2,
    "name": "sparo_cardiorrespiratorio_lle_hora_de_retorno_de_circulaci"
   },
   {
    "k": "text",
    "label": "Hora de suspensión de maniobras (si no hubo retorno)",
    "w": 2.0,
    "name": "sparo_cardiorrespiratorio_lle_hora_de_suspension_de_maniob"
   },
   {
    "k": "text",
    "label": "Dirigió la reanimación (nombre)",
    "w": 1.6,
    "name": "sparo_cardiorrespiratorio_lle_dirigio_la_reanimacion_nombr"
   }
  ]
 },
 {
  "t": "table",
  "id": "rcp",
  "heads": [
   "Hora",
   "Ritmo",
   "Intervención (ciclo de RCP, descarga en J, adrenalina, amiodarona, otra)",
   "Dosis",
   "Vía",
   "Respuesta / observaciones"
  ],
  "w": [
   0.6,
   1.0,
   2.6,
   0.7,
   0.6,
   1.6
  ],
  "rows": [
   [
    "rcp_r1_c1",
    "rcp_r1_c2",
    "rcp_r1_c3",
    "rcp_r1_c4",
    "rcp_r1_c5",
    "rcp_r1_c6"
   ],
   [
    "rcp_r2_c1",
    "rcp_r2_c2",
    "rcp_r2_c3",
    "rcp_r2_c4",
    "rcp_r2_c5",
    "rcp_r2_c6"
   ],
   [
    "rcp_r3_c1",
    "rcp_r3_c2",
    "rcp_r3_c3",
    "rcp_r3_c4",
    "rcp_r3_c5",
    "rcp_r3_c6"
   ],
   [
    "rcp_r4_c1",
    "rcp_r4_c2",
    "rcp_r4_c3",
    "rcp_r4_c4",
    "rcp_r4_c5",
    "rcp_r4_c6"
   ],
   [
    "rcp_r5_c1",
    "rcp_r5_c2",
    "rcp_r5_c3",
    "rcp_r5_c4",
    "rcp_r5_c5",
    "rcp_r5_c6"
   ],
   [
    "rcp_r6_c1",
    "rcp_r6_c2",
    "rcp_r6_c3",
    "rcp_r6_c4",
    "rcp_r6_c5",
    "rcp_r6_c6"
   ],
   [
    "rcp_r7_c1",
    "rcp_r7_c2",
    "rcp_r7_c3",
    "rcp_r7_c4",
    "rcp_r7_c5",
    "rcp_r7_c6"
   ],
   [
    "rcp_r8_c1",
    "rcp_r8_c2",
    "rcp_r8_c3",
    "rcp_r8_c4",
    "rcp_r8_c5",
    "rcp_r8_c6"
   ]
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Causas reversibles revisadas (4H y 4T)",
    "w": 1,
    "opts": [
     {
      "label": "Hipoxia",
      "name": "sparo_cardiorrespiratorio_lle_causas_reversibles_revisadas_hipoxia"
     },
     {
      "label": "Hipovolemia",
      "name": "sparo_cardiorrespiratorio_lle_causas_reversibles_revisadas_hipovolemia"
     },
     {
      "label": "Acidosis",
      "name": "sparo_cardiorrespiratorio_lle_causas_reversibles_revisadas_acidosis"
     },
     {
      "label": "Hipo/hiperkalemia",
      "name": "sparo_cardiorrespiratorio_lle_causas_reversibles_revisadas_hipo_hiperkalemia"
     },
     {
      "label": "Hipotermia",
      "name": "sparo_cardiorrespiratorio_lle_causas_reversibles_revisadas_hipotermia"
     },
     {
      "label": "Neumotórax a tensión",
      "name": "sparo_cardiorrespiratorio_lle_causas_reversibles_revisadas_neumotorax_a_tension"
     },
     {
      "label": "Taponamiento cardiaco",
      "name": "sparo_cardiorrespiratorio_lle_causas_reversibles_revisadas_taponamiento_cardiaco"
     },
     {
      "label": "Tóxicos / fármacos",
      "name": "sparo_cardiorrespiratorio_lle_causas_reversibles_revisadas_toxicos_farmacos"
     },
     {
      "label": "Trombosis pulmonar",
      "name": "sparo_cardiorrespiratorio_lle_causas_reversibles_revisadas_trombosis_pulmonar"
     },
     {
      "label": "Trombosis coronaria",
      "name": "sparo_cardiorrespiratorio_lle_causas_reversibles_revisadas_trombosis_coronaria"
     }
    ]
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "Causa probable",
    "w": 2,
    "name": "sparo_cardiorrespiratorio_lle_causa_probable"
   },
   {
    "k": "text",
    "label": "Estado neurológico y hemodinámico tras el retorno de la circulación; destino",
    "w": 4,
    "name": "sparo_cardiorrespiratorio_lle_estado_neurologico_y_hemodin"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "Notificación al cirujano: nombre y hora",
    "w": 2.5,
    "name": "sparo_cardiorrespiratorio_lle_notificacion_al_cirujano_nom"
   },
   {
    "k": "text",
    "label": "Notificación al familiar: nombre, parentesco y hora",
    "w": 3.5,
    "name": "sparo_cardiorrespiratorio_lle_notificacion_al_familiar_nom"
   }
  ]
 },
 {
  "t": "section",
  "title": "6. Otros medicamentos administrados (incluye bolos por catéter epidural)",
  "src": "NOM-006 11.1, 12.5; ASA Documentation"
 },
 {
  "t": "table",
  "id": "med",
  "heads": [
   "Medicamento",
   "Dosis (con unidad)",
   "Vía",
   "Hora(s)",
   "Medicamento",
   "Dosis (con unidad)",
   "Vía",
   "Hora(s)"
  ],
  "w": [
   2.2,
   1,
   0.6,
   0.9,
   2.2,
   1,
   0.6,
   0.9
  ],
  "rows": [
   [
    "med_r1_c1",
    "med_r1_c2",
    "med_r1_c3",
    "med_r1_c4",
    "med_r1_c5",
    "med_r1_c6",
    "med_r1_c7",
    "med_r1_c8"
   ],
   [
    "med_r2_c1",
    "med_r2_c2",
    "med_r2_c3",
    "med_r2_c4",
    "med_r2_c5",
    "med_r2_c6",
    "med_r2_c7",
    "med_r2_c8"
   ],
   [
    "med_r3_c1",
    "med_r3_c2",
    "med_r3_c3",
    "med_r3_c4",
    "med_r3_c5",
    "med_r3_c6",
    "med_r3_c7",
    "med_r3_c8"
   ],
   [
    "med_r4_c1",
    "med_r4_c2",
    "med_r4_c3",
    "med_r4_c4",
    "med_r4_c5",
    "med_r4_c6",
    "med_r4_c7",
    "med_r4_c8"
   ]
  ]
 },
 {
  "t": "section",
  "title": "7. Líquidos, componentes sanguíneos y balance",
  "src": "NOM-006 11.1, 12.5"
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "Cristaloides (tipo / ml)",
    "w": 1.2,
    "name": "s7_cristaloides_tipo_ml"
   },
   {
    "k": "text",
    "label": "Coloides (ml)",
    "w": 0.9,
    "name": "s7_coloides_ml"
   },
   {
    "k": "text",
    "label": "Concentrado eritrocitario (unidades / ml)",
    "w": 1.3,
    "name": "s7_concentrado_eritrocitario_un"
   },
   {
    "k": "text",
    "label": "Plasma fresco (unidades / ml)",
    "w": 1.1,
    "name": "s7_plasma_fresco_unidades_ml"
   },
   {
    "k": "text",
    "label": "Plaquetas / crioprecipitado (unidades)",
    "w": 1.2,
    "name": "s7_plaquetas_crioprecipitado_un"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "Sangrado estimado (ml)",
    "w": 1,
    "name": "s7_sangrado_estimado_ml"
   },
   {
    "k": "text",
    "label": "Diuresis (ml)",
    "w": 1,
    "name": "s7_diuresis_ml"
   },
   {
    "k": "text",
    "label": "Otras pérdidas (ml)",
    "w": 1,
    "name": "s7_otras_perdidas_ml"
   },
   {
    "k": "text",
    "label": "Total ingresos (ml)",
    "w": 1,
    "name": "s7_total_ingresos_ml"
   },
   {
    "k": "text",
    "label": "Total egresos (ml)",
    "w": 1,
    "name": "s7_total_egresos_ml"
   },
   {
    "k": "text",
    "label": "Balance (+/− ml)",
    "w": 1,
    "name": "s7_balance_ml"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Método de estimación del sangrado",
    "w": 1,
    "opts": [
     {
      "label": "Aspirador (menos irrigación)",
      "name": "s7_metodo_de_estimacion_del_san_aspirador_menos_irrigacion"
     },
     {
      "label": "Conteo de gasas y compresas",
      "name": "s7_metodo_de_estimacion_del_san_conteo_de_gasas_y_compresas"
     },
     {
      "label": "Visual",
      "name": "s7_metodo_de_estimacion_del_san_visual"
     },
     {
      "label": "Otro",
      "name": "s7_metodo_de_estimacion_del_san_otro"
     }
    ]
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Estrategia de fluidoterapia",
    "w": 1,
    "opts": [
     {
      "label": "Por balance",
      "name": "s7_estrategia_de_fluidoterapia_por_balance"
     },
     {
      "label": "Ritmo fijo (ml/kg/h)",
      "name": "s7_estrategia_de_fluidoterapia_ritmo_fijo_ml_kg_h"
     },
     {
      "label": "Guiada por metas dinámicas",
      "name": "s7_estrategia_de_fluidoterapia_guiada_por_metas_dinamicas"
     }
    ]
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Sangrado concordado con cirujano y enfermería",
    "w": 2.0,
    "opts": [
     {
      "label": "Sí",
      "name": "s7_sangrado_concordado_con_ciru_si"
     },
     {
      "label": "No",
      "name": "s7_sangrado_concordado_con_ciru_no"
     }
    ]
   },
   {
    "k": "text",
    "label": "Otro método / cifra de cada servicio si no concuerda",
    "w": 2.0,
    "name": "s7_otro_metodo_cifra_de_cada_se"
   },
   {
    "k": "text",
    "label": "Metas de fluidoterapia (p. ej., VPP < 13 %, 2 ml/kg/h)",
    "w": 2.0,
    "name": "s7_metas_de_fluidoterapia_p_ej_"
   }
  ]
 },
 {
  "t": "section",
  "title": "8. Término del procedimiento anestésico-quirúrgico",
  "src": "NOM-006 11.1, 12.3.2, 12.5"
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Reversión farmacológica",
    "w": 1.5,
    "opts": [
     {
      "label": "No",
      "name": "s8_reversion_farmacologica_no"
     },
     {
      "label": "Sí",
      "name": "s8_reversion_farmacologica_si"
     }
    ]
   },
   {
    "k": "text",
    "label": "Fármaco(s), dosis y hora (p. ej., sugammadex, neostigmina, naloxona, flumazenil)",
    "w": 2.6,
    "name": "s8_farmaco_s_dosis_y_hora_p_ej_"
   },
   {
    "k": "text",
    "label": "Complicaciones en la emersión",
    "w": 1.9,
    "name": "s8_complicaciones_en_la_emersio"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Monitoreo neuromuscular",
    "w": 3,
    "opts": [
     {
      "label": "Cuantitativo (aductor del pulgar)",
      "name": "s8_monitoreo_neuromuscular_cuantitativo_aductor_del_pul"
     },
     {
      "label": "Cualitativo",
      "name": "s8_monitoreo_neuromuscular_cualitativo"
     },
     {
      "label": "No se usó bloqueador neuromuscular",
      "name": "s8_monitoreo_neuromuscular_no_se_uso_bloqueador_neuromu"
     },
     {
      "label": "No se monitorizó",
      "name": "s8_monitoreo_neuromuscular_no_se_monitorizo"
     }
    ]
   },
   {
    "k": "text",
    "label": "Cociente TOF antes de extubar (meta ≥ 0.9)",
    "w": 1.4,
    "name": "s8_cociente_tof_antes_de_extuba"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Extubación",
    "w": 3.4,
    "opts": [
     {
      "label": "Previa aspiración gentil de secreciones",
      "name": "s8_extubacion_previa_aspiracion_gentil_de_"
     },
     {
      "label": "Paciente despierto",
      "name": "s8_extubacion_paciente_despierto"
     },
     {
      "label": "Extubación profunda (bajo anestesia)",
      "name": "s8_extubacion_extubacion_profunda_bajo_ane"
     },
     {
      "label": "Retiro de dispositivo supraglótico",
      "name": "s8_extubacion_retiro_de_dispositivo_suprag"
     },
     {
      "label": "Sale intubado",
      "name": "s8_extubacion_sale_intubado"
     }
    ]
   },
   {
    "k": "text",
    "label": "Retiro de catéter epidural al terminar: hora y punta íntegra",
    "w": 1.6,
    "name": "s8_retiro_de_cateter_epidural_a"
   }
  ]
 },
 {
  "t": "section",
  "title": "9. Estado clínico al egreso de la sala de operaciones",
  "src": "NOM-006 11.1, 12.3.2, 12.5; ASA PACU II"
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "TA (mmHg)",
    "w": 1,
    "name": "s9_ta_mmhg"
   },
   {
    "k": "text",
    "label": "FC (lpm)",
    "w": 0.8,
    "name": "s9_fc_lpm"
   },
   {
    "k": "text",
    "label": "FR (rpm)",
    "w": 0.8,
    "name": "s9_fr_rpm"
   },
   {
    "k": "text",
    "label": "SpO2 (%)",
    "w": 0.8,
    "name": "s9_spo2"
   },
   {
    "k": "text",
    "label": "Temp. (°C)",
    "w": 0.8,
    "name": "s9_temp_c"
   },
   {
    "k": "text",
    "label": "Dolor (escala, /10)",
    "w": 0.8,
    "name": "s9_dolor_escala_10"
   },
   {
    "k": "text",
    "label": "Aldrete (/10)",
    "w": 0.8,
    "name": "s9_aldrete_10"
   },
   {
    "k": "text",
    "label": "RASS",
    "w": 0.6,
    "name": "s9_rass"
   },
   {
    "k": "text",
    "label": "Bromage (0–3)",
    "w": 0.8,
    "name": "s9_bromage_03"
   }
  ]
 },
 {
  "t": "note",
  "text": "Dolor: anote la escala y el puntaje (p. ej., ENA 3, FLACC 2); todas van de 0 a 10 y en recuperación se usa la misma. Si el paciente puede autoinformar: ENA o EVA (desde los 8 años) o caras FPS-R (4 a 12 años). Si no puede: CRIES (neonatos), FLACC (2 meses a 7 años), r-FLACC (niños con discapacidad intelectual) o PAINAD (demencia o deterioro cognitivo que impide el autoinforme)."
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Vía aérea / ventilación",
    "w": 3.3,
    "opts": [
     {
      "label": "Permeable, ventilación espontánea",
      "name": "s9_via_aerea_ventilacion_permeable_ventilacion_espont"
     },
     {
      "label": "Cánula orofaríngea",
      "name": "s9_via_aerea_ventilacion_canula_orofaringea"
     },
     {
      "label": "Intubado (solo a terapia intensiva)",
      "name": "s9_via_aerea_ventilacion_intubado_solo_a_terapia_inte"
     }
    ]
   },
   {
    "k": "checks",
    "label": "Náusea / vómito",
    "w": 1.4,
    "opts": [
     {
      "label": "No",
      "name": "s9_nausea_vomito_no"
     },
     {
      "label": "Sí",
      "name": "s9_nausea_vomito_si"
     }
    ]
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Criterios de salida de sala (NOM-006 12.3.2)",
    "w": 1,
    "opts": [
     {
      "label": "Cirugía y anestesia concluidas",
      "name": "s9_criterios_de_salida_de_sala__cirugia_y_anestesia_concluid"
     },
     {
      "label": "Sin sangrado activo anormal",
      "name": "s9_criterios_de_salida_de_sala__sin_sangrado_activo_anormal"
     },
     {
      "label": "Extubado sin insuficiencia respiratoria",
      "name": "s9_criterios_de_salida_de_sala__extubado_sin_insuficiencia_r"
     },
     {
      "label": "Piel, circulación periférica y SpO2 normales para el paciente",
      "name": "s9_criterios_de_salida_de_sala__piel_circulacion_periferica_"
     },
     {
      "label": "Signos vitales estables",
      "name": "s9_criterios_de_salida_de_sala__signos_vitales_estables"
     },
     {
      "label": "Venoclisis permeable y funcionando",
      "name": "s9_criterios_de_salida_de_sala__venoclisis_permeable_y_funci"
     },
     {
      "label": "Sondas y drenajes fijos y funcionales",
      "name": "s9_criterios_de_salida_de_sala__sondas_y_drenajes_fijos_y_fu"
     },
     {
      "label": "Registro anestésico completo",
      "name": "s9_criterios_de_salida_de_sala__registro_anestesico_completo"
     },
     {
      "label": "Aldrete aceptable respecto a su basal",
      "name": "s9_criterios_de_salida_de_sala__aldrete_aceptable_respecto_a"
     }
    ]
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "Exploración neurológica (regional): nivel sensitivo, simetría y déficit no esperado; en bloqueo periférico, fuerza y sensibilidad de la extremidad bloqueada",
    "w": 1,
    "name": "s9_exploracion_neurologica_regi"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Accesos, sondas y drenajes con los que sale",
    "w": 3.3,
    "opts": [
     {
      "label": "Venoso periférico",
      "name": "s9_accesos_sondas_y_drenajes_co_venoso_periferico"
     },
     {
      "label": "Venoso central",
      "name": "s9_accesos_sondas_y_drenajes_co_venoso_central"
     },
     {
      "label": "Línea arterial",
      "name": "s9_accesos_sondas_y_drenajes_co_linea_arterial"
     },
     {
      "label": "Sonda vesical",
      "name": "s9_accesos_sondas_y_drenajes_co_sonda_vesical"
     },
     {
      "label": "Drenajes",
      "name": "s9_accesos_sondas_y_drenajes_co_drenajes"
     },
     {
      "label": "Catéter analgésico",
      "name": "s9_accesos_sondas_y_drenajes_co_cateter_analgesico"
     }
    ]
   },
   {
    "k": "text",
    "label": "Otros",
    "w": 1.6,
    "name": "s9_otros"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Pasa a",
    "w": 2.2,
    "opts": [
     {
      "label": "Unidad de cuidados postanestésicos",
      "name": "s9_pasa_a_unidad_de_cuidados_postanest"
     },
     {
      "label": "Hospitalización (paso directo)",
      "name": "s9_pasa_a_hospitalizacion_paso_directo"
     },
     {
      "label": "Terapia intensiva",
      "name": "s9_pasa_a_terapia_intensiva"
     },
     {
      "label": "Otro",
      "name": "s9_pasa_a_otro"
     }
    ]
   },
   {
    "k": "text",
    "label": "Especificar (otro)",
    "w": 1.6,
    "name": "s9_especificar_otro"
   },
   {
    "k": "checks",
    "label": "Traslado acompañado por anestesiólogo con monitoreo y O2",
    "w": 2.0,
    "opts": [
     {
      "label": "Sí",
      "name": "s9_traslado_acompanado_por_anes_si"
     },
     {
      "label": "No",
      "name": "s9_traslado_acompanado_por_anes_no"
     }
    ]
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "Si pasa directo a hospitalización (NOM-006 12.7): puntaje al salir (Aldrete ≥ 9 o White ≥ 12), justificación clínica y cirujano que está de acuerdo",
    "w": 1,
    "name": "s9_si_pasa_directo_a_hospitaliz"
   }
  ]
 },
 {
  "t": "note",
  "text": "Paciente intubado: no ingresa a recuperación (NOM-006 12.3.2.3); se traslada a terapia intensiva como paciente crítico, con el equipo del Apéndice C de la NOM-006."
 },
 {
  "t": "section",
  "title": "10. Entrega del paciente en recuperación (comunicación efectiva)",
  "src": "ASA PACU III; NOM-006 8.12, 12.4; AESP 2; MOCEBPASS G.3"
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Información entregada",
    "w": 1,
    "opts": [
     {
      "label": "Identificación y alergias",
      "name": "s10_informacion_entregada_identificacion_y_alergias"
     },
     {
      "label": "Procedimiento y técnica",
      "name": "s10_informacion_entregada_procedimiento_y_tecnica"
     },
     {
      "label": "Vía aérea y extubación",
      "name": "s10_informacion_entregada_via_aerea_y_extubacion"
     },
     {
      "label": "Eventos transanestésicos",
      "name": "s10_informacion_entregada_eventos_transanestesicos"
     },
     {
      "label": "Balance y sangrado",
      "name": "s10_informacion_entregada_balance_y_sangrado"
     },
     {
      "label": "Analgesia y hora del último opioide / bloqueador neuromuscular",
      "name": "s10_informacion_entregada_analgesia_y_hora_del_ultimo_"
     },
     {
      "label": "Nivel de bloqueo y catéteres",
      "name": "s10_informacion_entregada_nivel_de_bloqueo_y_cateteres"
     },
     {
      "label": "Pendientes y datos de alarma",
      "name": "s10_informacion_entregada_pendientes_y_datos_de_alarma"
     }
    ]
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "Hora de ingreso a recuperación",
    "w": 1,
    "name": "s10_hora_de_ingreso_a_recuperaci"
   },
   {
    "k": "text",
    "label": "Recibe (enfermería o médico: nombre completo, cargo y matrícula; si el anestesiólogo sigue a cargo, anótelo)",
    "w": 3.0,
    "name": "s10_recibe_enfermeria_o_medico_n"
   },
   {
    "k": "text",
    "label": "Firma de quien recibe",
    "w": 1.0,
    "name": "s10_firma_de_quien_recibe"
   }
  ]
 },
 {
  "t": "section",
  "title": "11. Indicaciones (plan de manejo y tratamiento inmediato)",
  "src": "NOM-006 12.4, 12.5; práctica de la unidad; MOCEBPASS D.45, D.24"
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "",
    "w": 1,
    "opts": [
     {
      "label": "1. Monitoreo continuo",
      "name": "s11_evento_1_monitoreo_continuo"
     },
     {
      "label": "2. O2 suplementario (anotar vía y L/min)",
      "name": "s11_evento_2_o2_suplementario_anotar_vi"
     },
     {
      "label": "3. Vigilar datos de sangrado",
      "name": "s11_evento_3_vigilar_datos_de_sangrado"
     },
     {
      "label": "4. Vigilar datos de toxicidad por anestésicos locales",
      "name": "s11_evento_4_vigilar_datos_de_toxicidad"
     },
     {
      "label": "5. Vigilar nivel sensitivo y motor (Bromage)",
      "name": "s11_evento_5_vigilar_nivel_sensitivo_y_"
     },
     {
      "label": "6. Vigilar sedación y frecuencia respiratoria tras opioides",
      "name": "s11_evento_6_vigilar_sedacion_y_frecuen"
     },
     {
      "label": "7. Avisar a anestesiología si el bloqueo motor no remite en el tiempo esperado o reaparece",
      "name": "s11_evento_7_avisar_a_anestesiologia_si"
     },
     {
      "label": "8. Avisar a anestesiología ante datos de alarma",
      "name": "s11_evento_8_avisar_a_anestesiologia_an"
     }
    ]
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "O2 por (puntas nasales / mascarilla facial) a ___ L/min",
    "w": 2,
    "name": "s11_o2_por_puntas_nasales_mascar"
   },
   {
    "k": "text",
    "label": "Retiro de catéter neuroaxial (intervalo con anticoagulante)",
    "w": 2,
    "name": "s11_retiro_de_cateter_neuroaxial"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "area",
    "label": "Analgesia (esquema multimodal: fármaco, dosis, vía, horario y duración; rescates y cuándo darlos; manejo de catéter epidural)",
    "w": 1,
    "lines": 2,
    "name": "s11_analgesia_esquema_multimodal"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "area",
    "label": "Otras indicaciones (antiemético, líquidos, vía oral, deambulación, datos de alarma)",
    "w": 1,
    "lines": 2,
    "name": "s11_otras_indicaciones_antiemeti"
   }
  ]
 },
 {
  "t": "section",
  "title": "12. Vigilancia en recuperación y criterios de egreso",
  "src": "NOM-006 4.3, 12.3.2, 12.6; ASA PACU IV–V; MOCEBPASS C.5"
 },
 {
  "t": "score",
  "id": "ald",
  "title": "Escala de Aldrete modificada (Aldrete, 1995) — anote 0, 1 o 2 por rubro",
  "items": [
   {
    "item": "Actividad",
    "crit": "2 = mueve 4 extremidades | 1 = mueve 2 | 0 = no mueve"
   },
   {
    "item": "Respiración",
    "crit": "2 = respira profundo y tose | 1 = disnea o resp. limitada | 0 = apnea"
   },
   {
    "item": "Circulación (TA)",
    "crit": "2 = ±20% basal | 1 = ±20–49% | 0 = ±≥50%"
   },
   {
    "item": "Conciencia",
    "crit": "2 = despierto | 1 = responde al llamado | 0 = no responde"
   },
   {
    "item": "SpO2",
    "crit": "2 = >92% aire ambiente | 1 = O2 para >90% | 0 = <90% con O2"
   }
  ],
  "cols": [
   "Ingreso",
   "15 min",
   "30 min",
   "60 min",
   "Egreso"
  ],
  "cells": [
   [
    "ald_actividad_ingreso",
    "ald_actividad_15_min",
    "ald_actividad_30_min",
    "ald_actividad_60_min",
    "ald_actividad_egreso"
   ],
   [
    "ald_respiracion_ingreso",
    "ald_respiracion_15_min",
    "ald_respiracion_30_min",
    "ald_respiracion_60_min",
    "ald_respiracion_egreso"
   ],
   [
    "ald_circulacion_ta_ingreso",
    "ald_circulacion_ta_15_min",
    "ald_circulacion_ta_30_min",
    "ald_circulacion_ta_60_min",
    "ald_circulacion_ta_egreso"
   ],
   [
    "ald_conciencia_ingreso",
    "ald_conciencia_15_min",
    "ald_conciencia_30_min",
    "ald_conciencia_60_min",
    "ald_conciencia_egreso"
   ],
   [
    "ald_spo2_ingreso",
    "ald_spo2_15_min",
    "ald_spo2_30_min",
    "ald_spo2_60_min",
    "ald_spo2_egreso"
   ]
  ],
  "totals": [
   "ald_total_ingreso",
   "ald_total_15_min",
   "ald_total_30_min",
   "ald_total_60_min",
   "ald_total_egreso"
  ],
  "max": 2,
  "note": "Egreso de recuperación: Aldrete ≥ 9 (o valor basal del paciente)."
 },
 {
  "t": "score",
  "id": "bro",
  "title": "Escala de Bromage (bloqueo motor, anestesia neuroaxial) — anote 0 a 3",
  "items": [
   {
    "item": "Bromage",
    "crit": "0 = flexiona cadera, rodilla y tobillo | 1 = flexiona rodilla y pie, no eleva la pierna | 2 = solo pie | 3 = ningún movimiento"
   }
  ],
  "cols": [
   "Ingreso",
   "15 min",
   "30 min",
   "60 min",
   "Egreso"
  ],
  "cells": [
   [
    "bro_bromage_ingreso",
    "bro_bromage_15_min",
    "bro_bromage_30_min",
    "bro_bromage_60_min",
    "bro_bromage_egreso"
   ]
  ],
  "totals": [],
  "max": 3,
  "note": "Sugerido para egreso: Bromage ≤ 1 y regresión del nivel sensitivo (≥ 2 dermatomas o por debajo de T10)."
 },
 {
  "t": "table",
  "id": "sv",
  "heads": [
   "Tiempo",
   "TA",
   "FC",
   "FR",
   "SpO2",
   "Temp.",
   "Dolor (0–10)",
   "NVPO",
   "Nivel sensitivo",
   "RASS"
  ],
  "w": [
   1,
   1.1,
   0.7,
   0.7,
   0.7,
   0.7,
   0.9,
   0.7,
   1,
   0.6
  ],
  "rows": [
   [
    "sv_r1_c1",
    "sv_r1_c2",
    "sv_r1_c3",
    "sv_r1_c4",
    "sv_r1_c5",
    "sv_r1_c6",
    "sv_r1_c7",
    "sv_r1_c8",
    "sv_r1_c9",
    "sv_r1_c10"
   ],
   [
    "sv_r2_c1",
    "sv_r2_c2",
    "sv_r2_c3",
    "sv_r2_c4",
    "sv_r2_c5",
    "sv_r2_c6",
    "sv_r2_c7",
    "sv_r2_c8",
    "sv_r2_c9",
    "sv_r2_c10"
   ],
   [
    "sv_r3_c1",
    "sv_r3_c2",
    "sv_r3_c3",
    "sv_r3_c4",
    "sv_r3_c5",
    "sv_r3_c6",
    "sv_r3_c7",
    "sv_r3_c8",
    "sv_r3_c9",
    "sv_r3_c10"
   ],
   [
    "sv_r4_c1",
    "sv_r4_c2",
    "sv_r4_c3",
    "sv_r4_c4",
    "sv_r4_c5",
    "sv_r4_c6",
    "sv_r4_c7",
    "sv_r4_c8",
    "sv_r4_c9",
    "sv_r4_c10"
   ],
   [
    "sv_r5_c1",
    "sv_r5_c2",
    "sv_r5_c3",
    "sv_r5_c4",
    "sv_r5_c5",
    "sv_r5_c6",
    "sv_r5_c7",
    "sv_r5_c8",
    "sv_r5_c9",
    "sv_r5_c10"
   ]
  ]
 },
 {
  "t": "score",
  "id": "pad",
  "title": "PADSS — solo cirugía ambulatoria (egreso a domicilio, Chung 1995) — anote 0, 1 o 2",
  "items": [
   {
    "item": "Signos vitales",
    "crit": "2 = ±20% basal | 1 = ±20–40% | 0 = >40%"
   },
   {
    "item": "Deambulación",
    "crit": "2 = marcha estable, sin mareo | 1 = con ayuda | 0 = no deambula / mareo"
   },
   {
    "item": "Náusea / vómito",
    "crit": "2 = mínimo | 1 = moderado | 0 = severo"
   },
   {
    "item": "Dolor",
    "crit": "2 = mínimo, controlado con VO | 1 = moderado | 0 = severo"
   },
   {
    "item": "Sangrado quirúrgico",
    "crit": "2 = mínimo | 1 = moderado | 0 = severo"
   }
  ],
  "cols": [
   "Egreso"
  ],
  "cells": [
   [
    "pad_signos_vitales_egreso"
   ],
   [
    "pad_deambulacion_egreso"
   ],
   [
    "pad_nausea_vomito_egreso"
   ],
   [
    "pad_dolor_egreso"
   ],
   [
    "pad_sangrado_quirurgico_egreso"
   ]
  ],
  "totals": [
   "pad_total_egreso"
  ],
  "max": 2,
  "note": "Egreso a domicilio: PADSS ≥ 9, con acompañante adulto responsable e indicaciones por escrito."
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Criterios cumplidos al egreso",
    "w": 1,
    "opts": [
     {
      "label": "Aldrete ≥ 9",
      "name": "s12_criterios_cumplidos_al_egres_aldrete_9"
     },
     {
      "label": "Bromage ≤ 1",
      "name": "s12_criterios_cumplidos_al_egres_bromage_1"
     },
     {
      "label": "Dolor ≤ 3 o controlado",
      "name": "s12_criterios_cumplidos_al_egres_dolor_3_o_controlado"
     },
     {
      "label": "Sin NVPO",
      "name": "s12_criterios_cumplidos_al_egres_sin_nvpo"
     },
     {
      "label": "Sin sangrado activo",
      "name": "s12_criterios_cumplidos_al_egres_sin_sangrado_activo"
     },
     {
      "label": "Temperatura ≥ 36 °C",
      "name": "s12_criterios_cumplidos_al_egres_temperatura_36_c"
     },
     {
      "label": "Micción (si aplica)",
      "name": "s12_criterios_cumplidos_al_egres_miccion_si_aplica"
     },
     {
      "label": "PADSS ≥ 9 (ambulatorio)",
      "name": "s12_criterios_cumplidos_al_egres_padss_9_ambulatorio"
     },
     {
      "label": "Exploración neurológica documentada (regional)",
      "name": "s12_criterios_cumplidos_al_egres_exploracion_neurologica_docu"
     },
     {
      "label": "Nota postquirúrgica y plan postoperatorio en el expediente",
      "name": "s12_criterios_cumplidos_al_egres_nota_postquirurgica_y_plan_p"
     }
    ]
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Tamizaje de delirium (≥ 65 años o en riesgo; Nu-DESC o CAM)",
    "w": 2.4,
    "opts": [
     {
      "label": "No aplica",
      "name": "s12_tamizaje_de_delirium_65_anos_no_aplica"
     },
     {
      "label": "Negativo",
      "name": "s12_tamizaje_de_delirium_65_anos_negativo"
     },
     {
      "label": "Positivo",
      "name": "s12_tamizaje_de_delirium_65_anos_positivo"
     }
    ]
   },
   {
    "k": "text",
    "label": "Conducta si es positivo",
    "w": 2.4,
    "name": "s12_conducta_si_es_positivo"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Ambulatorio: entregado por escrito al acompañante adulto",
    "w": 1,
    "opts": [
     {
      "label": "Datos de alarma",
      "name": "s12_ambulatorio_entregado_por_es_datos_de_alarma"
     },
     {
      "label": "Teléfono de contacto 24 h",
      "name": "s12_ambulatorio_entregado_por_es_telefono_de_contacto_24_h"
     },
     {
      "label": "Analgesia en casa",
      "name": "s12_ambulatorio_entregado_por_es_analgesia_en_casa"
     },
     {
      "label": "Orientación sobre lactancia (si aplica)",
      "name": "s12_ambulatorio_entregado_por_es_orientacion_sobre_lactancia_"
     }
    ]
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Vía aérea difícil: alerta escrita para futuras anestesias",
    "w": 1,
    "opts": [
     {
      "label": "No aplica",
      "name": "s12_via_aerea_dificil_alerta_esc_no_aplica"
     },
     {
      "label": "Sí, entregada al paciente",
      "name": "s12_via_aerea_dificil_alerta_esc_si_entregada_al_paciente"
     }
    ]
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Bloqueo motor o sensitivo residual al egreso",
    "w": 1.6,
    "opts": [
     {
      "label": "No",
      "name": "s12_bloqueo_motor_o_sensitivo_re_no"
     },
     {
      "label": "Sí",
      "name": "s12_bloqueo_motor_o_sensitivo_re_si"
     }
    ]
   },
   {
    "k": "text",
    "label": "Si persiste: nivel, Bromage, hora esperada de remisión y a quién se avisó",
    "w": 3.4,
    "name": "s12_si_persiste_nivel_bromage_ho"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "Hora de egreso de recuperación",
    "w": 1,
    "name": "s12_hora_de_egreso_de_recuperaci"
   },
   {
    "k": "text",
    "label": "Tiempo de estancia",
    "w": 0.9,
    "name": "s12_tiempo_de_estancia"
   },
   {
    "k": "checks",
    "label": "Destino",
    "w": 2.65,
    "opts": [
     {
      "label": "Hospitalización",
      "name": "s12_destino_hospitalizacion"
     },
     {
      "label": "Terapia intensiva",
      "name": "s12_destino_terapia_intensiva"
     },
     {
      "label": "Domicilio",
      "name": "s12_destino_domicilio"
     },
     {
      "label": "Otro",
      "name": "s12_destino_otro"
     }
    ]
   },
   {
    "k": "text",
    "label": "Especificar (otro)",
    "w": 1.55,
    "name": "s12_especificar_otro"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "area",
    "label": "Resumen de la evolución en recuperación, tratamiento administrado, motivo de egreso y pendientes",
    "w": 1,
    "lines": 2,
    "name": "s12_resumen_de_la_evolucion_en_r"
   }
  ]
 },
 {
  "t": "sign",
  "titles": [
   "Anestesiólogo que autoriza el egreso de recuperación"
  ],
  "names": [
   "firma1_nombre",
   "firma1_cedula_profesional",
   "firma1_cedula_de_especialidad",
   "firma1_fecha_y_hora"
  ]
 },
 {
  "t": "section",
  "title": "13. Valoración postanestésica de seguimiento (recomendada en las primeras 24–48 h)",
  "src": "ASA Documentation; CMS 482.52"
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "Fecha y hora",
    "w": 1,
    "name": "s13_fecha_y_hora"
   },
   {
    "k": "checks",
    "label": "Complicaciones o quejas relacionadas con la anestesia",
    "w": 2.6,
    "opts": [
     {
      "label": "No",
      "name": "s13_complicaciones_o_quejas_rela_no"
     },
     {
      "label": "Sí",
      "name": "s13_complicaciones_o_quejas_rela_si"
     }
    ]
   },
   {
    "k": "checks",
    "label": "Cefalea postpunción",
    "w": 1.2,
    "opts": [
     {
      "label": "No",
      "name": "s13_cefalea_postpuncion_no"
     },
     {
      "label": "Sí",
      "name": "s13_cefalea_postpuncion_si"
     }
    ]
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Remisión completa del bloqueo motor y sensitivo",
    "w": 2,
    "opts": [
     {
      "label": "Sí",
      "name": "s13_remision_completa_del_bloque_si"
     },
     {
      "label": "No",
      "name": "s13_remision_completa_del_bloque_no"
     }
    ]
   },
   {
    "k": "text",
    "label": "Hora de remisión / conducta si no remitió",
    "w": 3,
    "name": "s13_hora_de_remision_conducta_si"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "area",
    "label": "Hallazgos (función respiratoria, cardiovascular, estado mental, temperatura, dolor, NVPO, hidratación, función neurológica del bloqueo) y plan",
    "w": 1,
    "lines": 2,
    "name": "s13_hallazgos_funcion_respirator"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "Valoró: nombre completo, cédula profesional y de especialidad",
    "w": 3,
    "name": "s13_valoro_nombre_completo_cedul"
   },
   {
    "k": "text",
    "label": "Firma",
    "w": 1.5,
    "name": "s13_firma"
   }
  ]
 },
 {
  "t": "section",
  "title": "14. Responsables",
  "src": "NOM-004 5.10; NOM-006 12.5, 12.6; MOCEBPASS AI B.5"
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "",
    "w": 1,
    "opts": [
     {
      "label": "Las duraciones, las horas anotadas, el nivel de punción, los fármacos, el sangrado y los eventos de esta nota coinciden con el registro anestésico",
      "name": "s14_evento_las_duraciones_las_horas_ano"
     }
    ]
   }
  ]
 },
 {
  "t": "sign",
  "titles": [
   "Anestesiólogo que administró la anestesia y elabora la nota"
  ],
  "names": [
   "firma1_nombre_2",
   "firma1_cedula_profesional_2",
   "firma1_cedula_de_especialidad_2",
   "firma1_fecha_y_hora_2"
  ]
 },
 {
  "t": "note",
  "text": "Escriba nombre completo, cédula profesional y de especialidad, y firme de forma autógrafa (imprima la nota), salvo que su hospital use expediente electrónico con firma electrónica; escribir el nombre en el campo Firma no sustituye la firma (NOM-004 5.10). Sin abreviaturas, enmendaduras ni tachaduras (NOM-004 5.11); una corrección se hace con nota aclaratoria fechada y firmada. Si la nota se elabora después, anote la hora real de elaboración. En caso de relevo, registrar fecha, hora, nombre y firma de quien entrega y quien recibe (NOM-006 8.12). Si participa un residente, también firma la nota y debe constar la supervisión presencial del especialista (NOM-006 5.2)."
 }
];
