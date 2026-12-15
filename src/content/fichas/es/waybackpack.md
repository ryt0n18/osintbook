---
titulo: "Waybackpack"
descripcion: "Programa de terminal que lista y descarga de golpe todas las copias que la Wayback Machine guarda de una URL. Útil para comparar cómo cambió una página."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Waybackpack es una herramienta de línea de comandos escrita en Python. Le das una URL y **descarga todas las copias
que la Wayback Machine tiene de ella**, cada una en su carpeta con la fecha como nombre. También puede solo **listar**
las copias.

Sirve para:

- Tener en tu equipo, ordenadas, todas las versiones de una página y compararlas con un programa de diferencias.
- Acotar por fechas (`--from-date`, `--to-date`) y quedarte con una copia al mes (`--collapse`).
- Conservar pruebas por si la copia en línea se pierde o cambia.

El proyecto no recibe cambios desde 2025 (la última versión es la 0.6.4), pero la herramienta sigue funcionando.

## Instalación

Necesitas Python. Instálalo con `pip` (el comando está en esta ficha), mejor dentro de un entorno virtual. Comprueba la
versión con `waybackpack --version` y consulta todas las opciones con `waybackpack --help`.

## Ejemplo práctico

Caso: quieres ver cómo cambió la portada de `example.com` durante 2025, una copia por mes.

1. Mira primero qué hay, sin descargar nada:

   ```bash
   waybackpack example.com --list --from-date 2025 --to-date 2025
   ```

   Imprime una dirección de la Wayback Machine por cada copia, con su marca de tiempo (`20250101004557`…).

2. Descarga una por mes, siguiendo las redirecciones y pidiendo el archivo tal cual lo guardó el archivo:

   ```bash
   waybackpack example.com -d copias --from-date 2025 --to-date 2025 \
     --collapse timestamp:6 --follow-redirects --raw --delay 1
   ```

3. Se crea una carpeta por copia, por ejemplo `copias/20250101004557/example.com/index.html`.
4. Compara dos versiones con `diff copias/20250101004557/example.com/index.html copias/20251201000848/example.com/index.html`.

Con ese ejemplo salen 12 carpetas, de enero a diciembre de 2025.

## Requisitos y limitaciones

- Solo descarga lo que la Wayback Machine tiene. Si una página no se archivó, no hay nada.
- Descarga por URL exacta: `example.com` y `example.com/contacto` son distintas.
- Es amable con el servidor: usa `--delay` para espaciar las peticiones. El programa recomienda indicar en
  `--user-agent` la palabra `waybackpack` y un contacto.
- Sin `--raw`, la Wayback Machine reescribe el HTML (añade su barra y cambia enlaces).
- Cada copia son datos del tercero que publicó la web: respeta su uso.

## Errores frecuentes

- **Los archivos descargados están vacíos (0 bytes)** → la copia es una redirección (código 302) y no la sigues. Añade
  `--follow-redirects`.
- **Falla `--uniques-only`** con una excepción sobre `showDupeCount` → el servicio de la Wayback Machine no responde
  a esa opción. Quítala y filtra con `--collapse`.
- **Muchas peticiones fallidas** → baja el ritmo con `--delay` y aumenta `--max-retries`.
- **No pasa nada con `--quiet`** → es lo esperado: oculta el progreso. Mira la carpeta de destino.

## Alternativas

La propia Wayback Machine permite navegar por las copias sin instalar nada y es mejor para mirar una o dos. Usa
Waybackpack cuando necesites **todas** o un rango. Para vigilar una página hacia delante, en lugar de hacia atrás,
Change Detection la compara cada cierto tiempo.
