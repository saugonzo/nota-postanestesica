# Valoración preanestésica con narrativa automática

Subpágina de la misma página web (`/valoracion-preanestesica/`). Llena la valoración preanestésica completa (nota preanestésica, secciones 1 a 12) y la valoración preinducción (sección 13), y redacta al mismo tiempo la narrativa con la secuencia del formato:
identificación → procedimiento → antecedentes → medicamentos → exploración física → vía aérea y broncoaspiración → estudios → riesgo y pronóstico → plan anestésico → indicaciones numeradas → información y consentimiento → firma.
La valoración preinducción se redacta como nota aparte, solo si se llena.

**Regla de la narrativa:** solo aparece lo que se capturó. Si un campo, casilla o sección queda vacío, la frase o el párrafo se omite.

## Qué hace

- Muestra todos los campos del PDF rellenable (`Valoracion_preanestesica_rellenable.pdf`), con los mismos nombres de campo.
- Redacta la narrativa en vivo; la copia, la descarga como Word o la imprime (cada nota en hoja aparte).
- Descarga el **PDF rellenable original ya llenado**, con nombre completo, fecha de nacimiento, expediente y fecha repetidos en la hoja de continuación (NOM-004 5.9; AESP 1).
- **Pasar a nota postanestésica:** abre la nota postanestésica en otra pestaña con la identificación, el peso y la talla, las alergias, el diagnóstico, la cirugía propuesta (como cirugía realizada, para revisarla), el cirujano, el tipo de cirugía y atención, la posición, el ASA (salvo que haya cambiado en la preinducción), el ayuno real, el anestesiólogo que reevaluó y los documentos integrados. Los datos viajan solo en `sessionStorage` de la pestaña nueva y se borran en cuanto se leen.
- Calcula el IMC. Las casillas de opción única se comportan como tales; "Ninguno" excluye a las demás opciones; la E del estado físico ASA se combina con I a VI.
- Guarda y abre borradores como archivo en el equipo de quien los descarga.

## Privacidad

Todo ocurre en el navegador. La página no envía datos a ningún servidor, no usa cookies ni almacenamiento local, y al cerrar o recargar la pestaña se pierde lo capturado.

## Archivos

| Archivo | Contenido |
|---|---|
| `index.html` | Página (usa `../css/estilos.css` y `../vendor/pdf-lib.min.js` de la nota postanestésica) |
| `js/spec.js` | Campos y secciones (generado desde `spec_vpa.py` del formato) |
| `js/narrativa.js` | Redacción narrativa |
| `js/app.js` | Formulario, cálculo de IMC, PDF y borradores |
| `tools/export_spec_vpa.py` | Regenera `js/spec.js` cuando cambie el formato |

## Si cambia el formato

1. Regenerar el PDF con los scripts de `fuentes_generador/` del formato (ver su `LEEME.txt`) y copiar aquí `Valoracion_preanestesica_rellenable.pdf`.
2. `python3 tools/export_spec_vpa.py <carpeta fuentes_generador> Valoracion_preanestesica_rellenable.pdf /tmp/spec.json` y luego
   `(echo -n "window.SPEC = "; cat /tmp/spec.json; echo ";") > js/spec.js`. El script comprueba que cada nombre exista en el PDF.
3. Si se agregó o renombró un campo, ajustar su frase en `js/narrativa.js`.
