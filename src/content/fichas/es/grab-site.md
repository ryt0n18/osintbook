---
titulo: "grab-site"
descripcion: "Rastreador web de código abierto que copia un sitio entero en ficheros WARC, con panel para seguir cada rastreo. Úsalo solo en webs que puedas archivar."
actualizada: 2026-12-15
---

## Qué es y para qué sirve

grab-site es un rastreador web de código abierto pensado para archivar sitios. Le das una URL y recorre el sitio
de forma recursiva, guardando las respuestas en ficheros WARC, un formato estándar de archivo web. Incluye un panel
para seguir varios rastreos a la vez.

En una investigación sirve para conservar un sitio que puede cambiar o desaparecer, por ejemplo la web de una
organización o un blog público, en el estado en que estaba en una fecha concreta. Un archivo completo es más sólido
como prueba que una captura suelta, pero solo puedes hacerlo con sitios que tengas derecho a archivar.

## Instalación

grab-site necesita Python 3.12, 3.13 o 3.14, y el proyecto recomienda instalarlo con `uv`. En Linux:

```bash
uv tool install --python=3.12 --no-binary-package lxml git+https://github.com/ArchiveTeam/grab-site/
```

En macOS hacen falta primero las dependencias de Homebrew:

```bash
brew install python@3.12 libxslt re2 pkg-config
```

y después el mismo comando de `uv`. El repositorio oficial explica las dependencias de cada distribución en
[github.com/ArchiveTeam/grab-site](https://github.com/ArchiveTeam/grab-site).

## Ejemplo práctico

Para probarlo, rastrea una web de ejemplo reservada:

```bash
grab-site https://example.com/
```

El rastreo guarda sus resultados en ficheros WARC, y el panel muestra qué URLs se están recorriendo mientras
se ejecuta. Al terminar, revisa el número de páginas guardadas antes de dar el archivo por completo.

## Requisitos y limitaciones

- Linux o macOS, Python 3.12 a 3.14 y uv.
- Un sitio grande puede ocupar muchísimo espacio en disco y tardar días.
- Copiar un sitio no te da derechos sobre su contenido. Respeta el copyright y las condiciones de uso.
- Algunos sitios bloquean rastreadores o limitan las peticiones; el rastreo quedará incompleto.
- No archives áreas privadas ni contenido de cuentas de terceros.

## Errores frecuentes

- **Falla la instalación de `lxml`.** Instala las dependencias del sistema que indica la documentación de tu distribución.
- **El rastreo se queda corto.** Revisa las reglas de exclusión y las páginas que el sitio bloquea a los rastreadores.
- **Consume demasiado disco.** Limita el rastreo a un directorio concreto en lugar de todo el dominio.

## Alternativas

Para guardar una sola página con todos sus recursos, Monolith o SingleFile son más sencillos. grab-site es para
archivar un sitio completo.
