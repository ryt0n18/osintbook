---
titulo: "yt-dlp"
descripcion: "Descarga vídeos y sus metadatos de miles de webs desde la terminal para guardar una copia antes de que los borren. Gratis y libre."
actualizada: 2026-12-05
---

## Qué es y para qué sirve

yt-dlp es un programa de **terminal** (la ventana donde se escriben órdenes) que descarga vídeo y audio de miles de
webs: plataformas de vídeo, redes sociales, medios de comunicación… Nació como continuación de youtube-dl y hoy es
el proyecto de referencia, con versiones nuevas cada pocas semanas.

En una investigación su gran utilidad es **preservar**: los vídeos se borran, se editan o se hacen privados, y una
copia local con sus datos es la única forma de demostrar después qué se publicó. Además del vídeo, yt-dlp guarda:

- los **metadatos**: título, canal, fecha de subida, duración, descripción, etiquetas, visitas…;
- la **miniatura**, los **subtítulos** y, en algunas webs, los **comentarios**;
- solo un **fragmento** del vídeo, si no lo necesitas entero.

Es software libre con licencia Unlicense, que lo deja en el dominio público.

## Instalación

Elige una de estas vías (los comandos de cada sistema aparecen en esta ficha):

- **Con pip**, el instalador de Python (necesitas Python 3.11 o superior): instala yt-dlp con sus dependencias
  recomendadas. Para actualizar, vuelve a ejecutar el mismo comando.
- **Con un gestor de paquetes**: Homebrew en macOS o winget en Windows.
- **Con el ejecutable** de la página de versiones del repositorio: `yt-dlp.exe` en Windows y `yt-dlp_macos` en
  macOS, que no necesitan Python. Se actualizan con `yt-dlp -U`.

Instala también dos piezas aparte, que la documentación considera muy recomendables:

- **ffmpeg**, para unir el vídeo y el audio cuando la web los sirve por separado (casi siempre en calidad alta).
- **Un entorno de JavaScript**, como Deno (el recomendado) o Node.js, necesario para el soporte completo de
  YouTube.

## Ejemplo práctico

Vamos a preservar un vídeo público: el cortometraje libre *Big Buck Bunny*, publicado por la Blender Foundation.
Probado con yt-dlp 2026.11.23 en Linux.

Primero, ver sus datos sin descargar nada:

```bash
yt-dlp --skip-download --print "%(title)s | %(uploader)s | %(upload_date)s | %(duration_string)s" "https://www.youtube.com/watch?v=aqz-KE-bpKQ"
```

```text
Big Buck Bunny 60fps 4K - Official Blender Foundation Short Film | Blender | 20141110 | 10:35
```

Después, guardar los metadatos completos y la miniatura con un nombre que empiece por la fecha de subida:

```bash
yt-dlp --skip-download --write-info-json --write-thumbnail -o "%(upload_date)s_%(id)s.%(ext)s" "https://www.youtube.com/watch?v=aqz-KE-bpKQ"
```

Salen dos archivos: `20141110_aqz-KE-bpKQ.info.json`, con 64 campos (entre ellos los 61 formatos disponibles), y
la miniatura `20141110_aqz-KE-bpKQ.webp`.

Por último, descargar solo los primeros 15 segundos en 480p como máximo:

```bash
yt-dlp -f "bv*[height<=480]+ba/b[height<=480]" --download-sections "*0:00-0:15" -o "%(upload_date)s_%(id)s.%(ext)s" "https://www.youtube.com/watch?v=aqz-KE-bpKQ"
```

Resultado: un `.mp4` de 854×480 y 15 segundos, de 1,2 MB. Con `yt-dlp -F <url>` ves la lista de formatos antes de
elegir. Si la copia va a servir como prueba, anota la fecha de descarga y calcula la huella del archivo con
`sha256sum`.

## Requisitos y limitaciones

- Funciona en Linux, macOS y Windows. Con pip necesita Python 3.11 o superior.
- Sin **ffmpeg** no puede unir vídeo y audio separados ni convertir formatos.
- Las webs cambian a menudo y rompen la descarga: **mantén yt-dlp actualizado**. Si una web falla, prueba antes la
  versión `nightly`, que es la que el proyecto recomienda para uso normal.
- El contenido privado o con restricción de edad solo se descarga si usas las cookies de tu propia sesión
  (`--cookies-from-browser`).
- Descargar no te da derechos sobre el vídeo: respeta los derechos de autor y las condiciones de cada web.

## Errores frecuentes

- **`WARNING: [youtube] No supported JavaScript runtime could be found`** → instala Deno o, si ya tienes Node.js,
  añade `--js-runtimes node` al comando.
- **Sale el vídeo sin sonido, o vídeo y audio en dos archivos** → falta ffmpeg o no está en el `PATH` (la lista de
  carpetas donde el sistema busca programas). Instálalo y vuelve a descargar.
- **`HTTP Error 403: Forbidden` o una web que antes funcionaba deja de hacerlo** → actualiza: `yt-dlp -U` con el
  ejecutable, o el comando de pip otra vez. Si sigue fallando, pasa a `nightly`.
- **Actualizas con `yt-dlp -U` y sigue fallando** → `-U` solo sirve con el ejecutable. Si lo instalaste con pip,
  Homebrew o winget, actualiza con esa misma herramienta.
- **«Sign in to confirm you're not a bot»** → la web pide sesión. Usa `--cookies-from-browser firefox` (o tu
  navegador) con una cuenta tuya.

## Alternativas

yt-dlp es la opción más completa y mantenida para descargar vídeo desde la terminal: si una web es compatible, casi
seguro es la mejor vía. Si prefieres no usar la terminal, hay programas con ventanas que llevan yt-dlp por dentro.
Para guardar la página entera (texto, comentarios visibles, contexto) además del vídeo, compleméntalo con un archivo
web como la Wayback Machine.
