# Nota postanestésica con narrativa automática

Página web estática (sin servidor) para llenar la nota postanestésica completa y obtener, al mismo tiempo, la versión narrativa con la secuencia de la unidad:
identificación → ingreso a sala → técnica e inducción → mantenimiento → transanestésico → líquidos → medicación → término y emersión → pasa a (signos vitales, Aldrete, RASS, Bromage) → entrega → indicaciones numeradas → firma.
La nota de egreso de recuperación (sección 12) y la valoración de seguimiento (sección 13) se redactan aparte, solo si se llenan.

**Regla de la narrativa:** solo aparece lo que se capturó. Si un campo, casilla o sección queda vacío, la frase o el párrafo se omite.

La **valoración preanestésica** está en la subcarpeta [`valoracion-preanestesica/`](valoracion-preanestesica/) (misma página, mismo método; ver su README).

## Qué hace

- Muestra todos los campos del PDF rellenable completo (`Nota_postanestesica_rellenable.pdf`), con los mismos nombres de campo.
- Redacta la narrativa en vivo, mientras se llena.
- Copia la narrativa, la descarga como Word o la imprime (cada nota en hoja aparte).
- Descarga el **PDF rellenable original ya llenado**, con la identificación repetida en cada hoja.
- Calcula IMC, tiempo de torniquete, balance (ingresos − egresos) y totales de Aldrete y PADSS.
- Guarda y abre borradores como archivo en el equipo de quien los descarga.

## Privacidad

Todo ocurre en el navegador. La página no envía datos a ningún servidor, no usa cookies ni almacenamiento local, y al cerrar o recargar la pestaña se pierde lo capturado (el navegador avisa antes de salir).

## Archivos

| Archivo | Contenido |
|---|---|
| `index.html`, `css/estilos.css` | Página |
| `js/spec.js` | Campos y secciones (generado desde `spec.py` del formato) |
| `js/narrativa.js` | Redacción narrativa |
| `js/app.js` | Formulario, cálculos, PDF y borradores |
| `vendor/pdf-lib.min.js` | [pdf-lib](https://pdf-lib.js.org) 1.17.1 (licencia MIT) para llenar el PDF |
| `tools/export_spec.py` | Regenera `js/spec.js` cuando cambie el formato |

## Si cambia el formato

1. Regenerar el PDF con los scripts de `fuentes_generador/` y copiar aquí `Nota_postanestesica_rellenable.pdf`.
2. `python3 tools/export_spec.py <carpeta fuentes_generador> /tmp/spec.json` y luego
   `(echo -n "window.SPEC = "; cat /tmp/spec.json; echo ";") > js/spec.js`.
3. Si se agregó o renombró un campo, ajustar su frase en `js/narrativa.js`.

## Publicación

GitHub Pages: *Settings → Pages → Source: Deploy from a branch → main / (root)*.
