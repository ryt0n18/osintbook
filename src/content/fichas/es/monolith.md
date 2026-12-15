---
titulo: "Monolith"
descripcion: "Guarda una página web completa, con su CSS e imágenes, en un único archivo HTML. Una herramienta de línea de comandos para archivar páginas."
actualizada: 2026-12-15
---

## Qué es y para qué sirve

Monolith es una herramienta de línea de comandos de código abierto que toma una página web y la guarda en un
único archivo HTML. Dentro del archivo van incrustados los estilos, las imágenes y las fuentes, así que
puedes abrirlo sin conexión y sin que dependa de nada externo.

En una investigación sirve para conservar evidencia. Una página puede cambiar o desaparecer; un archivo
guardado con la fecha de captura te deja una copia tal como estaba. Para páginas que ya no existen, un
archivo web público puede tener una copia hecha por otra persona.

## Instalación

Monolith está escrito en Rust. En Linux, macOS y Windows puedes instalarlo con el gestor que ya uses:

- Con Cargo, en cualquier sistema con el lenguaje Rust instalado: `cargo install monolith`.
- En macOS, con Homebrew: `brew install monolith`.
- En Windows, con Winget: `winget install --id=Y2Z.Monolith -e`.

El proyecto documenta más opciones (Chocolatey, Scoop, Arch Linux, Docker) en su
[README oficial](https://github.com/Y2Z/monolith#installation). Si el comando no se encuentra después de
instalar con Cargo, revisa que la carpeta `~/.cargo/bin` esté en el `PATH`.

## Ejemplo práctico

Guardamos una página de ejemplo, `example.com`, un dominio reservado para documentación:

```bash
monolith https://example.com -o ejemplo.html
```

El comando descarga la página y sus recursos y escribe `ejemplo.html`. Abre ese archivo con cualquier
navegador: se ve igual, aunque no haya conexión. Para omitir partes concretas hay opciones como `-i`
(sin imágenes), `-j` (sin scripts), `-s` (sin estilos) o `-f` (sin fuentes web). La lista completa está en
la ayuda, que se ve con `monolith --help`.

## Requisitos y limitaciones

- No necesita cuenta ni pagos. Solo hay que tener el sistema y el gestor de paquetes elegido.
- **No ejecuta JavaScript.** Una web que carga su contenido con scripts puede salir incompleta. La opción
  `-B` usa un navegador ya instalado para renderizar la página antes de guardarla. El README explica cómo
  configurarlo.
- Las páginas con muchas imágenes o vídeos generan archivos grandes.
- No guarda lo que solo aparece tras iniciar sesión o pulsar botones, salvo que pases las cookies con `-C`.

## Errores frecuentes

- **«monolith: no se encuentra el comando».** La instalación con Cargo deja el ejecutable en `~/.cargo/bin`.
  Añade esa carpeta al `PATH` o usa el gestor de paquetes de tu sistema.
- **El archivo guardado está casi vacío.** Casi siempre es una web que se construye con JavaScript. Prueba la
  opción `-B` con un navegador instalado.
- **El archivo pesa demasiado.** Excluye lo que no necesites, por ejemplo las imágenes con `-i`.

## Alternativas

Elige Monolith si necesitas un archivo único desde la terminal, por ejemplo para automatizar capturas. Si
prefieres guardar la página desde el navegador que ya tienes abierto, las extensiones como SingleFile hacen
lo mismo sin línea de comandos.
