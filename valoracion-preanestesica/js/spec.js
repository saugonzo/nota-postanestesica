window.SPEC = [
 {
  "t": "section",
  "title": "1. Identificación del paciente y de la nota",
  "src": "NOM-004 5.9, 5.10; AESP 1",
  "parte": "valoracion"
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
    "label": "Servicio / área",
    "w": 1.4,
    "name": "s1_servicio_area"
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
    "w": 1.3,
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
    "label": "Cama (si aplica)",
    "w": 0.7,
    "name": "s1_cama_si_aplica"
   },
   {
    "k": "text",
    "label": "Peso (kg)",
    "w": 0.6,
    "name": "s1_peso_kg"
   },
   {
    "k": "text",
    "label": "Talla (cm)",
    "w": 0.6,
    "name": "s1_talla_cm"
   },
   {
    "k": "text",
    "label": "IMC",
    "w": 0.5,
    "name": "s1_imc"
   },
   {
    "k": "checks",
    "label": "Valoración",
    "w": 2.5,
    "opts": [
     {
      "label": "Consulta preanestésica",
      "name": "s1_valoracion_consulta_preanestesica"
     },
     {
      "label": "En hospitalización",
      "name": "s1_valoracion_en_hospitalizacion"
     },
     {
      "label": "Urgencia",
      "name": "s1_valoracion_urgencia"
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
    "label": "Informante",
    "w": 2.85,
    "opts": [
     {
      "label": "Paciente",
      "name": "s1_informante_paciente"
     },
     {
      "label": "Familiar o responsable",
      "name": "s1_informante_familiar_o_responsable"
     },
     {
      "label": "Expediente (paciente no puede informar)",
      "name": "s1_informante_expediente_paciente_no_puede"
     }
    ]
   },
   {
    "k": "text",
    "label": "Nombre y parentesco del informante (si no es el paciente)",
    "w": 2.35,
    "name": "s1_nombre_y_parentesco_del_info"
   }
  ]
 },
 {
  "t": "section",
  "title": "2. Procedimiento propuesto",
  "src": "NOM-006 4.5, 9.1; NOM-004 8.5; IMSS VPA 2026",
  "parte": "valoracion"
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
    "label": "Cirugía / procedimiento propuesto",
    "w": 1.2,
    "name": "s2_cirugia_procedimiento_propue"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "Cirujano responsable",
    "w": 1.6,
    "name": "s2_cirujano_responsable"
   },
   {
    "k": "text",
    "label": "Fecha programada",
    "w": 0.8,
    "name": "s2_fecha_programada"
   },
   {
    "k": "text",
    "label": "Duración estimada (min)",
    "w": 0.8,
    "name": "s2_duracion_estimada_min"
   },
   {
    "k": "text",
    "label": "Posición quirúrgica",
    "w": 1.0,
    "name": "s2_posicion_quirurgica"
   },
   {
    "k": "text",
    "label": "Sangrado estimado (ml)",
    "w": 0.8,
    "name": "s2_sangrado_estimado_ml"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Tipo",
    "w": 1.4,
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
    "w": 1.9,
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
   },
   {
    "k": "checks",
    "label": "Riesgo del procedimiento (mortalidad a 30 días)",
    "w": 4.1,
    "opts": [
     {
      "label": "Bajo (< 1 %)",
      "name": "s2_riesgo_del_procedimiento_mor_bajo_1"
     },
     {
      "label": "Intermedio (1–5 %)",
      "name": "s2_riesgo_del_procedimiento_mor_intermedio_15"
     },
     {
      "label": "Alto (> 5 %)",
      "name": "s2_riesgo_del_procedimiento_mor_alto_5"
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
    "label": "Revisado",
    "w": 1,
    "opts": [
     {
      "label": "Expediente clínico",
      "name": "s2_revisado_expediente_clinico"
     },
     {
      "label": "Nota preoperatoria del cirujano",
      "name": "s2_revisado_nota_preoperatoria_del_ciruj"
     },
     {
      "label": "Valoración preoperatoria o interconsultas previas",
      "name": "s2_revisado_valoracion_preoperatoria_o_i"
     }
    ]
   }
  ]
 },
 {
  "t": "section",
  "title": "3. Antecedentes",
  "src": "NOM-006 9.1, 9.4.1; ASA Preanesthesia Care 3.2",
  "parte": "valoracion"
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "Alergias: agente y tipo de reacción (pregunte por medicamentos, látex, clorhexidina y medio de contraste; si no hay, anote “Niega”)",
    "w": 1,
    "name": "s3_alergias_agente_y_tipo_de_re"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Anestesias previas",
    "w": 1,
    "opts": [
     {
      "label": "Ninguna",
      "name": "s3_anestesias_previas_ninguna"
     },
     {
      "label": "Sin complicaciones",
      "name": "s3_anestesias_previas_sin_complicaciones"
     },
     {
      "label": "Vía aérea difícil",
      "name": "s3_anestesias_previas_via_aerea_dificil"
     },
     {
      "label": "NVPO",
      "name": "s3_anestesias_previas_nvpo"
     },
     {
      "label": "Reacción alérgica perioperatoria",
      "name": "s3_anestesias_previas_reaccion_alergica_perioperat"
     },
     {
      "label": "Hipertermia maligna",
      "name": "s3_anestesias_previas_hipertermia_maligna"
     },
     {
      "label": "Despertar prolongado",
      "name": "s3_anestesias_previas_despertar_prolongado"
     },
     {
      "label": "Despertar intraoperatorio",
      "name": "s3_anestesias_previas_despertar_intraoperatorio"
     },
     {
      "label": "Otra complicación",
      "name": "s3_anestesias_previas_otra_complicacion"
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
    "label": "Cirugías y anestesias previas (año, procedimiento, técnica y complicaciones)",
    "w": 3.0,
    "name": "s3_cirugias_y_anestesias_previa"
   },
   {
    "k": "checks",
    "label": "Familiares: hipertermia maligna o complicación anestésica",
    "w": 3.0,
    "opts": [
     {
      "label": "No",
      "name": "s3_familiares_hipertermia_malig_no"
     },
     {
      "label": "Sí",
      "name": "s3_familiares_hipertermia_malig_si"
     },
     {
      "label": "Se desconoce",
      "name": "s3_familiares_hipertermia_malig_se_desconoce"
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
    "label": "Comorbilidades",
    "w": 1,
    "opts": [
     {
      "label": "Ninguna",
      "name": "s3_comorbilidades_ninguna"
     },
     {
      "label": "Hipertensión arterial",
      "name": "s3_comorbilidades_hipertension_arterial"
     },
     {
      "label": "Cardiopatía isquémica",
      "name": "s3_comorbilidades_cardiopatia_isquemica"
     },
     {
      "label": "Insuficiencia cardiaca",
      "name": "s3_comorbilidades_insuficiencia_cardiaca"
     },
     {
      "label": "Arritmia",
      "name": "s3_comorbilidades_arritmia"
     },
     {
      "label": "Valvulopatía",
      "name": "s3_comorbilidades_valvulopatia"
     },
     {
      "label": "Enfermedad vascular cerebral",
      "name": "s3_comorbilidades_enfermedad_vascular_cerebral"
     },
     {
      "label": "Diabetes",
      "name": "s3_comorbilidades_diabetes"
     },
     {
      "label": "Enfermedad renal crónica",
      "name": "s3_comorbilidades_enfermedad_renal_cronica"
     },
     {
      "label": "Hepatopatía",
      "name": "s3_comorbilidades_hepatopatia"
     },
     {
      "label": "Asma",
      "name": "s3_comorbilidades_asma"
     },
     {
      "label": "EPOC",
      "name": "s3_comorbilidades_epoc"
     },
     {
      "label": "Apnea obstructiva del sueño",
      "name": "s3_comorbilidades_apnea_obstructiva_del_sueno"
     },
     {
      "label": "Enfermedad tiroidea",
      "name": "s3_comorbilidades_enfermedad_tiroidea"
     },
     {
      "label": "Anemia",
      "name": "s3_comorbilidades_anemia"
     },
     {
      "label": "Trastorno de la coagulación",
      "name": "s3_comorbilidades_trastorno_de_la_coagulacion"
     },
     {
      "label": "Enfermedad neurológica o neuromuscular",
      "name": "s3_comorbilidades_enfermedad_neurologica_o_neu"
     },
     {
      "label": "Reflujo / hernia hiatal",
      "name": "s3_comorbilidades_reflujo_hernia_hiatal"
     },
     {
      "label": "Trastorno psiquiátrico",
      "name": "s3_comorbilidades_trastorno_psiquiatrico"
     },
     {
      "label": "Infección respiratoria en las últimas 4 semanas",
      "name": "s3_comorbilidades_infeccion_respiratoria_en_la"
     },
     {
      "label": "Otra",
      "name": "s3_comorbilidades_otra"
     }
    ]
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "area",
    "label": "Evolución, control y tratamiento de cada comorbilidad (últimas cifras, crisis, hospitalizaciones, clase funcional)",
    "w": 1,
    "lines": 5,
    "name": "s3_evolucion_control_y_tratamie"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Tabaquismo",
    "w": 2.2,
    "opts": [
     {
      "label": "No",
      "name": "s3_tabaquismo_no"
     },
     {
      "label": "Actual",
      "name": "s3_tabaquismo_actual"
     },
     {
      "label": "Exfumador",
      "name": "s3_tabaquismo_exfumador"
     }
    ]
   },
   {
    "k": "checks",
    "label": "Alcohol",
    "w": 1.4,
    "opts": [
     {
      "label": "No",
      "name": "s3_alcohol_no"
     },
     {
      "label": "Sí",
      "name": "s3_alcohol_si"
     }
    ]
   },
   {
    "k": "checks",
    "label": "Cannabis",
    "w": 1.4,
    "opts": [
     {
      "label": "No",
      "name": "s3_cannabis_no"
     },
     {
      "label": "Sí",
      "name": "s3_cannabis_si"
     }
    ]
   },
   {
    "k": "checks",
    "label": "Otras sustancias",
    "w": 1.6,
    "opts": [
     {
      "label": "No",
      "name": "s3_otras_sustancias_no"
     },
     {
      "label": "Sí",
      "name": "s3_otras_sustancias_si"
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
    "label": "Consumo: sustancia, cantidad, frecuencia, vía y último consumo",
    "w": 1,
    "name": "s3_consumo_sustancia_cantidad_f"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Dispositivos implantados",
    "w": 2.7,
    "opts": [
     {
      "label": "Ninguno",
      "name": "s3_dispositivos_implantados_ninguno"
     },
     {
      "label": "Marcapasos",
      "name": "s3_dispositivos_implantados_marcapasos"
     },
     {
      "label": "Desfibrilador implantable",
      "name": "s3_dispositivos_implantados_desfibrilador_implantable"
     },
     {
      "label": "Neuroestimulador",
      "name": "s3_dispositivos_implantados_neuroestimulador"
     },
     {
      "label": "Bomba implantable",
      "name": "s3_dispositivos_implantados_bomba_implantable"
     },
     {
      "label": "Prótesis dental removible",
      "name": "s3_dispositivos_implantados_protesis_dental_removible"
     },
     {
      "label": "Otro",
      "name": "s3_dispositivos_implantados_otro"
     }
    ]
   },
   {
    "k": "text",
    "label": "Tipo, marca y última revisión",
    "w": 2.9,
    "name": "s3_tipo_marca_y_ultima_revision"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Posibilidad de embarazo",
    "w": 2.35,
    "opts": [
     {
      "label": "No aplica",
      "name": "s3_posibilidad_de_embarazo_no_aplica"
     },
     {
      "label": "No",
      "name": "s3_posibilidad_de_embarazo_no"
     },
     {
      "label": "Sí",
      "name": "s3_posibilidad_de_embarazo_si"
     },
     {
      "label": "Confirmado",
      "name": "s3_posibilidad_de_embarazo_confirmado"
     }
    ]
   },
   {
    "k": "text",
    "label": "FUM / semanas de gestación",
    "w": 0.9,
    "name": "s3_fum_semanas_de_gestacion"
   },
   {
    "k": "text",
    "label": "Transfusiones previas y reacciones",
    "w": 2.75,
    "name": "s3_transfusiones_previas_y_reac"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "Pediatría (si aplica): edad gestacional al nacer, infección respiratoria reciente, vacunación, desarrollo, quién acompaña",
    "w": 1,
    "name": "s3_pediatria_si_aplica_edad_ges"
   }
  ]
 },
 {
  "t": "section",
  "title": "4. Medicamentos actuales e indicación perioperatoria",
  "src": "ASA Preanesthesia Care 3.2; AESP 3; ACC/AHA 2024; ASRA 2025",
  "parte": "valoracion"
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "De alto riesgo perioperatorio",
    "w": 1,
    "opts": [
     {
      "label": "Ninguno",
      "name": "s4_de_alto_riesgo_perioperatori_ninguno"
     },
     {
      "label": "Anticoagulante",
      "name": "s4_de_alto_riesgo_perioperatori_anticoagulante"
     },
     {
      "label": "Antiagregante plaquetario",
      "name": "s4_de_alto_riesgo_perioperatori_antiagregante_plaquetario"
     },
     {
      "label": "Agonista GLP-1",
      "name": "s4_de_alto_riesgo_perioperatori_agonista_glp_1"
     },
     {
      "label": "Inhibidor SGLT2",
      "name": "s4_de_alto_riesgo_perioperatori_inhibidor_sglt2"
     },
     {
      "label": "Insulina / hipoglucemiantes",
      "name": "s4_de_alto_riesgo_perioperatori_insulina_hipoglucemiantes"
     },
     {
      "label": "IECA / ARA II",
      "name": "s4_de_alto_riesgo_perioperatori_ieca_ara_ii"
     },
     {
      "label": "Corticosteroide crónico",
      "name": "s4_de_alto_riesgo_perioperatori_corticosteroide_cronico"
     },
     {
      "label": "Antidepresivo / IMAO",
      "name": "s4_de_alto_riesgo_perioperatori_antidepresivo_imao"
     },
     {
      "label": "Herbolaria o suplementos",
      "name": "s4_de_alto_riesgo_perioperatori_herbolaria_o_suplementos"
     }
    ]
   }
  ]
 },
 {
  "t": "table",
  "id": "medact",
  "heads": [
   "Medicamento (nombre genérico)",
   "Dosis, vía y frecuencia",
   "Última dosis (fecha y hora)",
   "Indicación: continuar / suspender desde (fecha) / ajustar"
  ],
  "w": [
   2.2,
   1.6,
   1.2,
   2.6
  ],
  "rows": [
   [
    "medact_r1_c1",
    "medact_r1_c2",
    "medact_r1_c3",
    "medact_r1_c4"
   ],
   [
    "medact_r2_c1",
    "medact_r2_c2",
    "medact_r2_c3",
    "medact_r2_c4"
   ],
   [
    "medact_r3_c1",
    "medact_r3_c2",
    "medact_r3_c3",
    "medact_r3_c4"
   ],
   [
    "medact_r4_c1",
    "medact_r4_c2",
    "medact_r4_c3",
    "medact_r4_c4"
   ],
   [
    "medact_r5_c1",
    "medact_r5_c2",
    "medact_r5_c3",
    "medact_r5_c4"
   ],
   [
    "medact_r6_c1",
    "medact_r6_c2",
    "medact_r6_c3",
    "medact_r6_c4"
   ]
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "Antitrombóticos: plan de suspensión, terapia puente y reinicio; quién lo indicó; intervalo cumplido si se planea anestesia neuroaxial o bloqueo profundo",
    "w": 1,
    "name": "s4_antitromboticos_plan_de_susp"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "Agonista GLP-1: fármaco, dosis, última aplicación, fase de escalamiento y síntomas digestivos",
    "w": 1,
    "name": "s4_agonista_glp_1_farmaco_dosis"
   }
  ]
 },
 {
  "t": "section",
  "title": "5. Exploración física",
  "src": "NOM-006 9.1, 9.4.1; ASA Preanesthesia Care 3.2",
  "parte": "valoracion"
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "TA (mmHg)",
    "w": 0.9,
    "name": "s5_ta_mmhg"
   },
   {
    "k": "text",
    "label": "FC (lpm)",
    "w": 0.7,
    "name": "s5_fc_lpm"
   },
   {
    "k": "text",
    "label": "FR (rpm)",
    "w": 0.7,
    "name": "s5_fr_rpm"
   },
   {
    "k": "text",
    "label": "SpO2 aire ambiente (%)",
    "w": 1.1,
    "name": "s5_spo2_aire_ambiente"
   },
   {
    "k": "text",
    "label": "Temp. (°C)",
    "w": 0.7,
    "name": "s5_temp_c"
   },
   {
    "k": "text",
    "label": "Glucemia capilar (mg/dl, si aplica)",
    "w": 1.4,
    "name": "s5_glucemia_capilar_mg_dl_si_ap"
   },
   {
    "k": "text",
    "label": "Glasgow O/V/M (si aplica)",
    "w": 1.1,
    "name": "s5_glasgow_o_v_m_si_aplica"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "Estado general, estado mental y neurológico (déficit previo)",
    "w": 1,
    "name": "s5_estado_general_estado_mental"
   },
   {
    "k": "text",
    "label": "Cardiovascular (ruidos, soplos, edema, pulsos)",
    "w": 1,
    "name": "s5_cardiovascular_ruidos_soplos"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "Respiratorio",
    "w": 1,
    "name": "s5_respiratorio"
   },
   {
    "k": "text",
    "label": "Columna y sitio de punción (si se planea anestesia regional)",
    "w": 1,
    "name": "s5_columna_y_sitio_de_puncion_s"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "Accesos venosos (calidad)",
    "w": 1,
    "name": "s5_accesos_venosos_calidad"
   },
   {
    "k": "text",
    "label": "Otros hallazgos relevantes para la anestesia",
    "w": 1.4,
    "name": "s5_otros_hallazgos_relevantes_p"
   }
  ]
 },
 {
  "t": "section",
  "title": "6. Vía aérea y riesgo de broncoaspiración",
  "src": "ASA Vía Aérea Difícil 2022; IMSS VPA 2026; ASA Ayuno 2023",
  "parte": "valoracion"
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Mallampati modificado",
    "w": 1.95,
    "opts": [
     {
      "label": "I",
      "name": "s6_mallampati_modificado_i"
     },
     {
      "label": "II",
      "name": "s6_mallampati_modificado_ii"
     },
     {
      "label": "III",
      "name": "s6_mallampati_modificado_iii"
     },
     {
      "label": "IV",
      "name": "s6_mallampati_modificado_iv"
     }
    ]
   },
   {
    "k": "text",
    "label": "Apertura oral (cm)",
    "w": 0.8,
    "name": "s6_apertura_oral_cm"
   },
   {
    "k": "text",
    "label": "Tiromentoniana (cm)",
    "w": 0.85,
    "name": "s6_tiromentoniana_cm"
   },
   {
    "k": "text",
    "label": "Esternomentoniana (cm)",
    "w": 0.95,
    "name": "s6_esternomentoniana_cm"
   },
   {
    "k": "checks",
    "label": "Mordida del labio superior",
    "w": 1.8,
    "opts": [
     {
      "label": "I",
      "name": "s6_mordida_del_labio_superior_i"
     },
     {
      "label": "II",
      "name": "s6_mordida_del_labio_superior_ii"
     },
     {
      "label": "III",
      "name": "s6_mordida_del_labio_superior_iii"
     }
    ]
   },
   {
    "k": "text",
    "label": "Cuello (cm; STOP-Bang > 40)",
    "w": 1.05,
    "name": "s6_cuello_cm_stop_bang_40"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Extensión cervical",
    "w": 2.0,
    "opts": [
     {
      "label": "Normal",
      "name": "s6_extension_cervical_normal"
     },
     {
      "label": "Limitada",
      "name": "s6_extension_cervical_limitada"
     }
    ]
   },
   {
    "k": "checks",
    "label": "Protrusión mandibular",
    "w": 2.3,
    "opts": [
     {
      "label": "Adecuada",
      "name": "s6_protrusion_mandibular_adecuada"
     },
     {
      "label": "Limitada",
      "name": "s6_protrusion_mandibular_limitada"
     }
    ]
   },
   {
    "k": "checks",
    "label": "Dentición",
    "w": 3.7,
    "opts": [
     {
      "label": "Completa",
      "name": "s6_denticion_completa"
     },
     {
      "label": "Piezas flojas o frágiles",
      "name": "s6_denticion_piezas_flojas_o_fragiles"
     },
     {
      "label": "Prótesis removible",
      "name": "s6_denticion_protesis_removible"
     },
     {
      "label": "Edéntulo",
      "name": "s6_denticion_edentulo"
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
    "label": "Otros factores",
    "w": 1,
    "opts": [
     {
      "label": "Barba",
      "name": "s6_otros_factores_barba"
     },
     {
      "label": "Obesidad",
      "name": "s6_otros_factores_obesidad"
     },
     {
      "label": "Embarazo",
      "name": "s6_otros_factores_embarazo"
     },
     {
      "label": "Radiación o cirugía de cuello",
      "name": "s6_otros_factores_radiacion_o_cirugia_de_cuell"
     },
     {
      "label": "Masa o infección de vía aérea",
      "name": "s6_otros_factores_masa_o_infeccion_de_via_aere"
     },
     {
      "label": "Apnea obstructiva del sueño",
      "name": "s6_otros_factores_apnea_obstructiva_del_sueno"
     },
     {
      "label": "Vía aérea difícil conocida (alerta previa)",
      "name": "s6_otros_factores_via_aerea_dificil_conocida_a"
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
    "label": "Vía aérea difícil prevista",
    "w": 1.45,
    "opts": [
     {
      "label": "No",
      "name": "s6_via_aerea_dificil_prevista_no"
     },
     {
      "label": "Sí",
      "name": "s6_via_aerea_dificil_prevista_si"
     }
    ]
   },
   {
    "k": "text",
    "label": "EGRI (0–12, opcional)",
    "w": 0.7,
    "name": "s6_egri_012_opcional"
   },
   {
    "k": "checks",
    "label": "Dificultad prevista en",
    "w": 4.35,
    "opts": [
     {
      "label": "Ventilación con mascarilla",
      "name": "s6_dificultad_prevista_en_ventilacion_con_mascarilla"
     },
     {
      "label": "Laringoscopia / intubación",
      "name": "s6_dificultad_prevista_en_laringoscopia_intubacion"
     },
     {
      "label": "Supraglótico",
      "name": "s6_dificultad_prevista_en_supraglotico"
     },
     {
      "label": "Acceso frontal del cuello",
      "name": "s6_dificultad_prevista_en_acceso_frontal_del_cuello"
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
    "label": "Riesgo de broncoaspiración",
    "w": 3.65,
    "opts": [
     {
      "label": "No identificado",
      "name": "s6_riesgo_de_broncoaspiracion_no_identificado"
     },
     {
      "label": "Agonista GLP-1",
      "name": "s6_riesgo_de_broncoaspiracion_agonista_glp_1"
     },
     {
      "label": "Síntomas digestivos / gastroparesia",
      "name": "s6_riesgo_de_broncoaspiracion_sintomas_digestivos_gastropa"
     },
     {
      "label": "Obstrucción o sangrado digestivo",
      "name": "s6_riesgo_de_broncoaspiracion_obstruccion_o_sangrado_diges"
     },
     {
      "label": "Embarazo",
      "name": "s6_riesgo_de_broncoaspiracion_embarazo"
     },
     {
      "label": "Urgencia sin ayuno",
      "name": "s6_riesgo_de_broncoaspiracion_urgencia_sin_ayuno"
     }
    ]
   },
   {
    "k": "text",
    "label": "Conducta prevista",
    "w": 2.35,
    "name": "s6_conducta_prevista"
   }
  ]
 },
 {
  "t": "section",
  "title": "7. Estudios de laboratorio, gabinete e interconsultas",
  "src": "NOM-006 5.6, 9.2.2; IMSS VPO 2026",
  "parte": "valoracion"
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "Fecha",
    "w": 0.85,
    "name": "s7_fecha"
   },
   {
    "k": "text",
    "label": "Hb (g/dl)",
    "w": 0.7,
    "name": "s7_hb_g_dl"
   },
   {
    "k": "text",
    "label": "Hto (%)",
    "w": 0.6,
    "name": "s7_hto"
   },
   {
    "k": "text",
    "label": "Leucocitos (/mm³)",
    "w": 0.95,
    "name": "s7_leucocitos_mm3"
   },
   {
    "k": "text",
    "label": "Plaquetas",
    "w": 0.8,
    "name": "s7_plaquetas"
   },
   {
    "k": "text",
    "label": "TP / INR",
    "w": 0.8,
    "name": "s7_tp_inr"
   },
   {
    "k": "text",
    "label": "TTPa (s)",
    "w": 0.7,
    "name": "s7_ttpa_s"
   },
   {
    "k": "text",
    "label": "Glucosa",
    "w": 0.7,
    "name": "s7_glucosa"
   },
   {
    "k": "text",
    "label": "Creatinina",
    "w": 0.75,
    "name": "s7_creatinina"
   },
   {
    "k": "text",
    "label": "K (mEq/l)",
    "w": 0.7,
    "name": "s7_k_meq_l"
   },
   {
    "k": "text",
    "label": "Na (mEq/l)",
    "w": 0.7,
    "name": "s7_na_meq_l"
   },
   {
    "k": "text",
    "label": "HbA1c (%)",
    "w": 0.7,
    "name": "s7_hba1c"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "Grupo y Rh",
    "w": 0.7,
    "name": "s7_grupo_y_rh"
   },
   {
    "k": "text",
    "label": "ECG: fecha e interpretación",
    "w": 2.0,
    "name": "s7_ecg_fecha_e_interpretacion"
   },
   {
    "k": "text",
    "label": "Radiografía de tórax u otros estudios",
    "w": 2.0,
    "name": "s7_radiografia_de_torax_u_otros"
   },
   {
    "k": "text",
    "label": "Prueba de embarazo",
    "w": 0.9,
    "name": "s7_prueba_de_embarazo"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "Interconsultas: especialidad, fecha y recomendaciones",
    "w": 3.4,
    "name": "s7_interconsultas_especialidad_"
   },
   {
    "k": "text",
    "label": "Estudios solicitados y para qué (cambian el manejo)",
    "w": 2.6,
    "name": "s7_estudios_solicitados_y_para_"
   }
  ]
 },
 {
  "t": "section",
  "title": "8. Estado físico y valoración del riesgo",
  "src": "NOM-006 8.1, 9.2, 9.4.3",
  "parte": "valoracion"
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Estado físico ASA",
    "w": 2.25,
    "opts": [
     {
      "label": "I",
      "name": "s8_estado_fisico_asa_i"
     },
     {
      "label": "II",
      "name": "s8_estado_fisico_asa_ii"
     },
     {
      "label": "III",
      "name": "s8_estado_fisico_asa_iii"
     },
     {
      "label": "IV",
      "name": "s8_estado_fisico_asa_iv"
     },
     {
      "label": "V",
      "name": "s8_estado_fisico_asa_v"
     },
     {
      "label": "VI",
      "name": "s8_estado_fisico_asa_vi"
     },
     {
      "label": "E",
      "name": "s8_estado_fisico_asa_e"
     }
    ]
   },
   {
    "k": "text",
    "label": "Justificación de la clase ASA (enfermedad sistémica y su control)",
    "w": 3.75,
    "name": "s8_justificacion_de_la_clase_as"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Capacidad funcional",
    "w": 2.6,
    "opts": [
     {
      "label": "≥ 4 MET",
      "name": "s8_capacidad_funcional_4_met"
     },
     {
      "label": "< 4 MET",
      "name": "s8_capacidad_funcional_4_met_2"
     },
     {
      "label": "No valorable",
      "name": "s8_capacidad_funcional_no_valorable"
     }
    ]
   },
   {
    "k": "text",
    "label": "DASI (puntos)",
    "w": 0.7,
    "name": "s8_dasi_puntos"
   },
   {
    "k": "text",
    "label": "RCRI (Lee, 0–6)",
    "w": 0.7,
    "name": "s8_rcri_lee_06"
   },
   {
    "k": "text",
    "label": "ARISCAT",
    "w": 0.6,
    "name": "s8_ariscat"
   },
   {
    "k": "text",
    "label": "STOP-Bang (/8)",
    "w": 0.7,
    "name": "s8_stop_bang_8"
   },
   {
    "k": "text",
    "label": "Apfel (/4)",
    "w": 0.6,
    "name": "s8_apfel_4"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "Escala de fragilidad clínica (1–9, ≥ 65 años)",
    "w": 1.4,
    "name": "s8_escala_de_fragilidad_clinica"
   },
   {
    "k": "checks",
    "label": "Cognición basal (Mini-Cog, ≥ 65 años)",
    "w": 2.6,
    "opts": [
     {
      "label": "No aplica",
      "name": "s8_cognicion_basal_mini_cog_65__no_aplica"
     },
     {
      "label": "Normal",
      "name": "s8_cognicion_basal_mini_cog_65__normal"
     },
     {
      "label": "Alterada",
      "name": "s8_cognicion_basal_mini_cog_65__alterada"
     }
    ]
   },
   {
    "k": "text",
    "label": "Otras escalas (Caprini, Child-Pugh, otra)",
    "w": 2.0,
    "name": "s8_otras_escalas_caprini_child_"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "area",
    "label": "Riesgo anestésico-quirúrgico y pronóstico: principales riesgos identificados y su probable repercusión",
    "w": 1,
    "lines": 2,
    "name": "s8_riesgo_anestesico_quirurgico"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Condición no optimizada",
    "w": 1.6,
    "opts": [
     {
      "label": "No",
      "name": "s8_condicion_no_optimizada_no"
     },
     {
      "label": "Sí",
      "name": "s8_condicion_no_optimizada_si"
     }
    ]
   },
   {
    "k": "checks",
    "label": "Decisión",
    "w": 3.0,
    "opts": [
     {
      "label": "Proceder",
      "name": "s8_decision_proceder"
     },
     {
      "label": "Optimizar y reprogramar",
      "name": "s8_decision_optimizar_y_reprogramar"
     },
     {
      "label": "Diferir",
      "name": "s8_decision_diferir"
     },
     {
      "label": "Interconsulta",
      "name": "s8_decision_interconsulta"
     }
    ]
   },
   {
    "k": "text",
    "label": "Justificación",
    "w": 2.0,
    "name": "s8_justificacion"
   }
  ]
 },
 {
  "t": "section",
  "title": "9. Plan anestésico",
  "src": "NOM-006 8.1, 9.4.2; MOCEBPASS A.22, D.42; ASA Preanesthesia Care 2",
  "parte": "valoracion"
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Técnica propuesta",
    "w": 1,
    "opts": [
     {
      "label": "Anestesia general",
      "name": "s9_tecnica_propuesta_anestesia_general"
     },
     {
      "label": "Regional neuroaxial",
      "name": "s9_tecnica_propuesta_regional_neuroaxial"
     },
     {
      "label": "Bloqueo de nervio periférico / plexo / plano fascial",
      "name": "s9_tecnica_propuesta_bloqueo_de_nervio_periferico"
     },
     {
      "label": "Cuidados anestésicos monitorizados",
      "name": "s9_tecnica_propuesta_cuidados_anestesicos_monitor"
     },
     {
      "label": "Combinada (general + regional)",
      "name": "s9_tecnica_propuesta_combinada_general_regional"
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
    "label": "Técnica específica, método de administración, fármacos y líquidos previstos",
    "w": 3.6,
    "name": "s9_tecnica_especifica_metodo_de"
   },
   {
    "k": "checks",
    "label": "Profundidad planeada (ASA)",
    "w": 2.4,
    "opts": [
     {
      "label": "Mínima",
      "name": "s9_profundidad_planeada_asa_minima"
     },
     {
      "label": "Moderada",
      "name": "s9_profundidad_planeada_asa_moderada"
     },
     {
      "label": "Profunda",
      "name": "s9_profundidad_planeada_asa_profunda"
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
    "label": "Alternativa(s) si la técnica propuesta no es posible o falla",
    "w": 1,
    "name": "s9_alternativa_s_si_la_tecnica_"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Vía aérea",
    "w": 1,
    "opts": [
     {
      "label": "Sin instrumentación (regional o cuidados anestésicos monitorizados)",
      "name": "s9_via_aerea_sin_instrumentacion_regional"
     },
     {
      "label": "Laringoscopia directa",
      "name": "s9_via_aerea_laringoscopia_directa"
     },
     {
      "label": "Videolaringoscopia",
      "name": "s9_via_aerea_videolaringoscopia"
     },
     {
      "label": "Supraglótico",
      "name": "s9_via_aerea_supraglotico"
     },
     {
      "label": "Secuencia rápida",
      "name": "s9_via_aerea_secuencia_rapida"
     },
     {
      "label": "Intubación con paciente despierto",
      "name": "s9_via_aerea_intubacion_con_paciente_desp"
     },
     {
      "label": "Plan para vía aérea difícil (equipo y ayuda disponibles)",
      "name": "s9_via_aerea_plan_para_via_aerea_dificil_"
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
    "label": "Monitoreo y accesos adicionales",
    "w": 3.6,
    "opts": [
     {
      "label": "Ninguno",
      "name": "s9_monitoreo_y_accesos_adiciona_ninguno"
     },
     {
      "label": "Línea arterial",
      "name": "s9_monitoreo_y_accesos_adiciona_linea_arterial"
     },
     {
      "label": "Catéter venoso central",
      "name": "s9_monitoreo_y_accesos_adiciona_cateter_venoso_central"
     },
     {
      "label": "Monitoreo neuromuscular cuantitativo",
      "name": "s9_monitoreo_y_accesos_adiciona_monitoreo_neuromuscular_cuan"
     },
     {
      "label": "Profundidad anestésica (BIS u otro)",
      "name": "s9_monitoreo_y_accesos_adiciona_profundidad_anestesica_bis_u"
     },
     {
      "label": "Gasto urinario",
      "name": "s9_monitoreo_y_accesos_adiciona_gasto_urinario"
     },
     {
      "label": "Otro",
      "name": "s9_monitoreo_y_accesos_adiciona_otro"
     }
    ]
   },
   {
    "k": "text",
    "label": "Especificar (otro)",
    "w": 2.4,
    "name": "s9_especificar_otro"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "Analgesia postoperatoria planeada (multimodal, regional)",
    "w": 1,
    "name": "s9_analgesia_postoperatoria_pla"
   },
   {
    "k": "text",
    "label": "Profilaxis de NVPO según Apfel",
    "w": 1,
    "name": "s9_profilaxis_de_nvpo_segun_apf"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Componentes sanguíneos",
    "w": 2.8,
    "opts": [
     {
      "label": "No requiere",
      "name": "s9_componentes_sanguineos_no_requiere"
     },
     {
      "label": "Reserva solicitada",
      "name": "s9_componentes_sanguineos_reserva_solicitada"
     },
     {
      "label": "Disponibles",
      "name": "s9_componentes_sanguineos_disponibles"
     }
    ]
   },
   {
    "k": "text",
    "label": "Tipo y unidades",
    "w": 1.2,
    "name": "s9_tipo_y_unidades"
   },
   {
    "k": "checks",
    "label": "Acepta transfusión",
    "w": 2.0,
    "opts": [
     {
      "label": "Sí",
      "name": "s9_acepta_transfusion_si"
     },
     {
      "label": "No (rechazo documentado)",
      "name": "s9_acepta_transfusion_no_rechazo_documentado"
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
    "label": "Destino postoperatorio previsto",
    "w": 1,
    "opts": [
     {
      "label": "Recuperación y domicilio",
      "name": "s9_destino_postoperatorio_previ_recuperacion_y_domicilio"
     },
     {
      "label": "Recuperación y hospitalización",
      "name": "s9_destino_postoperatorio_previ_recuperacion_y_hospitalizaci"
     },
     {
      "label": "Terapia intensiva",
      "name": "s9_destino_postoperatorio_previ_terapia_intensiva"
     }
    ]
   }
  ]
 },
 {
  "t": "section",
  "title": "10. Indicaciones y recomendaciones preanestésicas",
  "src": "NOM-006 5.5, 9.4.4; ASA Ayuno 2017 y 2023",
  "parte": "valoracion"
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "Ayuno de sólidos desde (fecha y hora)",
    "w": 1.3,
    "name": "s10_ayuno_de_solidos_desde_fecha"
   },
   {
    "k": "text",
    "label": "Leche no humana o fórmula desde",
    "w": 1.1,
    "name": "s10_leche_no_humana_o_formula_de"
   },
   {
    "k": "text",
    "label": "Leche materna desde",
    "w": 0.9,
    "name": "s10_leche_materna_desde"
   },
   {
    "k": "text",
    "label": "Líquidos claros permitidos hasta",
    "w": 1.2,
    "name": "s10_liquidos_claros_permitidos_h"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "Premedicación: fármaco, dosis, vía y hora",
    "w": 1,
    "name": "s10_premedicacion_farmaco_dosis_"
   },
   {
    "k": "text",
    "label": "Medicamentos el día del procedimiento: tomar / suspender (ver sección 4)",
    "w": 1.2,
    "name": "s10_medicamentos_el_dia_del_proc"
   }
  ]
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
      "label": "Indicaciones entregadas por escrito",
      "name": "s10_evento_indicaciones_entregadas_por_"
     },
     {
      "label": "Traer su equipo de CPAP",
      "name": "s10_evento_traer_su_equipo_de_cpap"
     },
     {
      "label": "Acompañante adulto (ambulatorio)",
      "name": "s10_evento_acompanante_adulto_ambulator"
     },
     {
      "label": "Dieta líquida 24 h antes (GLP-1 con riesgo)",
      "name": "s10_evento_dieta_liquida_24_h_antes_glp"
     },
     {
      "label": "Ultrasonido gástrico el día del procedimiento",
      "name": "s10_evento_ultrasonido_gastrico_el_dia_"
     },
     {
      "label": "Suspender tabaco",
      "name": "s10_evento_suspender_tabaco"
     },
     {
      "label": "Retirar prótesis, joyería y maquillaje",
      "name": "s10_evento_retirar_protesis_joyeria_y_m"
     }
    ]
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "area",
    "label": "Otras indicaciones y recomendaciones (optimización, interconsultas, preparación)",
    "w": 1,
    "lines": 2,
    "name": "s10_otras_indicaciones_y_recomen"
   }
  ]
 },
 {
  "t": "section",
  "title": "11. Información al paciente y consentimiento",
  "src": "NOM-006 8.2, 9.2.1; NOM-004 10.1.1, 10.1.2.3; MOCEBPASS D.17",
  "parte": "valoracion"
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
      "label": "Se explicaron técnica, alternativas, beneficios, riesgos frecuentes y graves, y consecuencias de no aceptarla",
      "name": "s11_evento_se_explicaron_tecnica_altern"
     },
     {
      "label": "Se resolvieron dudas",
      "name": "s11_evento_se_resolvieron_dudas"
     },
     {
      "label": "Consentimiento informado específico para la anestesia, firmado",
      "name": "s11_evento_consentimiento_informado_esp"
     },
     {
      "label": "Rechazo informado documentado",
      "name": "s11_evento_rechazo_informado_documentad"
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
    "label": "Otorga",
    "w": 2.75,
    "opts": [
     {
      "label": "Paciente",
      "name": "s11_otorga_paciente"
     },
     {
      "label": "Familiar más cercano",
      "name": "s11_otorga_familiar_mas_cercano"
     },
     {
      "label": "Representante legal o tutor",
      "name": "s11_otorga_representante_legal_o_tutor"
     }
    ]
   },
   {
    "k": "text",
    "label": "Nombre y parentesco (si no es el paciente)",
    "w": 2.5,
    "name": "s11_nombre_y_parentesco_si_no_es"
   },
   {
    "k": "checks",
    "label": "Intérprete",
    "w": 0.95,
    "opts": [
     {
      "label": "No",
      "name": "s11_interprete_no"
     },
     {
      "label": "Sí",
      "name": "s11_interprete_si"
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
    "label": "Voluntad anticipada o indicación de no reanimar",
    "w": 2.25,
    "opts": [
     {
      "label": "No",
      "name": "s11_voluntad_anticipada_o_indica_no"
     },
     {
      "label": "Sí",
      "name": "s11_voluntad_anticipada_o_indica_si"
     }
    ]
   },
   {
    "k": "text",
    "label": "Alcance acordado durante la anestesia (qué se suspende y qué se mantiene)",
    "w": 3.75,
    "name": "s11_alcance_acordado_durante_la_"
   }
  ]
 },
 {
  "t": "section",
  "title": "12. Responsable de la valoración",
  "src": "NOM-004 5.10; NOM-006 9",
  "parte": "valoracion"
 },
 {
  "t": "sign",
  "titles": [
   "Anestesiólogo que realiza la valoración preanestésica"
  ],
  "names": [
   "firma_anestesiolog_nombre_completo",
   "firma_anestesiolog_cedula_profesional",
   "firma_anestesiolog_cedula_de_especialidad",
   "firma_anestesiolog_fecha_y_hora",
   "firma_anestesiolog_firma"
  ]
 },
 {
  "t": "section",
  "title": "13. Valoración preinducción (reevaluación inmediata antes de iniciar la anestesia)",
  "src": "NOM-006 5.4, 8.3, 10.1; MOCEBPASS A.23; AESP 1",
  "parte": "preinduccion"
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "text",
    "label": "Fecha",
    "w": 0.8,
    "name": "s13_fecha"
   },
   {
    "k": "text",
    "label": "Hora",
    "w": 0.6,
    "name": "s13_hora"
   },
   {
    "k": "checks",
    "label": "Lugar",
    "w": 1.6,
    "opts": [
     {
      "label": "Área preoperatoria",
      "name": "s13_lugar_area_preoperatoria"
     },
     {
      "label": "Sala",
      "name": "s13_lugar_sala"
     },
     {
      "label": "Otro",
      "name": "s13_lugar_otro"
     }
    ]
   },
   {
    "k": "text",
    "label": "Especificar (otro)",
    "w": 1.7,
    "name": "s13_especificar_otro"
   },
   {
    "k": "text",
    "label": "Tiempo desde la valoración (días)",
    "w": 1.0,
    "name": "s13_tiempo_desde_la_valoracion_d"
   }
  ]
 },
 {
  "t": "row",
  "fields": [
   {
    "k": "checks",
    "label": "Verificado",
    "w": 1,
    "opts": [
     {
      "label": "Identidad (nombre completo y fecha de nacimiento)",
      "name": "s13_verificado_identidad_nombre_completo_y_"
     },
     {
      "label": "Procedimiento y sitio",
      "name": "s13_verificado_procedimiento_y_sitio"
     },
     {
      "label": "Alergias",
      "name": "s13_verificado_alergias"
     },
     {
      "label": "Consentimiento para la anestesia en el expediente",
      "name": "s13_verificado_consentimiento_para_la_anest"
     },
     {
      "label": "Medicamentos tomados o suspendidos según lo indicado",
      "name": "s13_verificado_medicamentos_tomados_o_suspe"
     },
     {
      "label": "Estudios y componentes sanguíneos disponibles",
      "name": "s13_verificado_estudios_y_componentes_sangu"
     },
     {
      "label": "Equipo y fármacos de anestesia verificados",
      "name": "s13_verificado_equipo_y_farmacos_de_anestes"
     },
     {
      "label": "Premedicación indicada administrada",
      "name": "s13_verificado_premedicacion_indicada_admin"
     },
     {
      "label": "Sin cambios clínicos desde la valoración",
      "name": "s13_verificado_sin_cambios_clinicos_desde_l"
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
    "label": "Ayuno real: sólidos (h)",
    "w": 0.85,
    "name": "s13_ayuno_real_solidos_h"
   },
   {
    "k": "text",
    "label": "Líquidos claros (h)",
    "w": 0.75,
    "name": "s13_liquidos_claros_h"
   },
   {
    "k": "text",
    "label": "TA (mmHg)",
    "w": 0.7,
    "name": "s13_ta_mmhg"
   },
   {
    "k": "text",
    "label": "FC (lpm)",
    "w": 0.55,
    "name": "s13_fc_lpm"
   },
   {
    "k": "text",
    "label": "SpO2 (%)",
    "w": 0.55,
    "name": "s13_spo2"
   },
   {
    "k": "text",
    "label": "Temp. (°C)",
    "w": 0.55,
    "name": "s13_temp_c"
   },
   {
    "k": "text",
    "label": "Glucemia (si aplica)",
    "w": 0.75,
    "name": "s13_glucemia_si_aplica"
   },
   {
    "k": "checks",
    "label": "Síntomas digestivos (GLP-1)",
    "w": 1.8,
    "opts": [
     {
      "label": "No",
      "name": "s13_sintomas_digestivos_glp_1_no"
     },
     {
      "label": "Sí",
      "name": "s13_sintomas_digestivos_glp_1_si"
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
    "label": "Cambios clínicos y conducta (proceder, modificar el plan o diferir, con el motivo)",
    "w": 3.6,
    "name": "s13_cambios_clinicos_y_conducta_"
   },
   {
    "k": "checks",
    "label": "Estado físico ASA cambia",
    "w": 1.4,
    "opts": [
     {
      "label": "No",
      "name": "s13_estado_fisico_asa_cambia_no"
     },
     {
      "label": "Sí",
      "name": "s13_estado_fisico_asa_cambia_si"
     }
    ]
   },
   {
    "k": "text",
    "label": "Nueva clase",
    "w": 0.6,
    "name": "s13_nueva_clase"
   }
  ]
 },
 {
  "t": "sign",
  "titles": [
   "Anestesiólogo que reevalúa y administrará la anestesia"
  ],
  "names": [
   "firma_anestesiolog_nombre_completo_2",
   "firma_anestesiolog_cedula_profesional_2",
   "firma_anestesiolog_cedula_de_especialidad_2",
   "firma_anestesiolog_fecha_y_hora_2",
   "firma_anestesiolog_firma_2"
  ]
 }
];
