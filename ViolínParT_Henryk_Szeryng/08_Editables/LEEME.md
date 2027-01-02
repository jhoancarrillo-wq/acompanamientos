# Archivos editables

- `motor/`: el video como código. `main.js` contiene las ocho secuencias (la última reúne la respuesta y la pregunta), sus tiempos y los rótulos; `eng.js`, el motor de papel en 3D (Three.js); `tex/`, todas las capas recortadas en PNG.
- `scripts/`: preparación de capas, sonido, mezcla y subtítulos. Son los guiones de trabajo originales: esperan la estructura de carpetas de producción y algunas rutas deben ajustarse.
- `audio/`: voz, música y efectos por separado, más la mezcla final.
- `out.ass`: subtítulos con estilo.
- `fotos_originales/`: las fotografías de archivo sin retocar.

## Cambiar la voz provisional por la tuya

Graba el guion y envíalo. Basta un solo archivo. Se ajustan los tiempos de `main.js`, `subs.py` y `mez.py` a tu lectura y se vuelve a renderizar; no hace falta rehacer las imágenes.

## Ver el video en vivo

Desde `motor/`, ejecuta `python3 -m http.server` y abre `http://localhost:8000`. En la consola del navegador, `pintar(30)` muestra el segundo 30.
