# Cómo contribuir

Las normas completas están en [`CLAUDE.md`](CLAUDE.md) y mandan sobre este archivo. Aquí va el resumen
práctico.

## Flujo

1. Coge un issue que esté asignado a ti en el tablero y muévelo a «En curso».
2. Rama desde `main` actualizado: `git switch main && git pull && git switch -c <tu-nombre>/<tarea>`
   (`alvaro/…` o `jose/…`).
3. Commits pequeños, en español y en imperativo: `Añade ficha de Sherlock`.
4. Antes del PR: `npm run build` sin errores (cuando exista el esqueleto, desde F1).
5. Abre el PR con la plantilla y enlaza el issue (`Closes #N`). Mueve el issue a «En revisión» en el tablero.
6. Fusiónalo tú mismo con *squash* cuando la CI esté en verde y pasa el issue a «Hecho». No hace falta que lo
   revise el otro (puedes pedirle opinión si quieres). Nada directo a `main`.

## Fichas de herramientas

- Usa el comando `/ficha <herramienta>` de Claude Code: sigue el esquema de `CLAUDE.md` §5.
- Antes de hacerla, comprueba que es apta (`CLAUDE.md` §2) y que no está en
  [`docs/descartes.md`](docs/descartes.md).
- Solo web oficial y repositorio original. Redacción propia, sin copiar. Ejemplos con datos ficticios.
- Instálala y pruébala de verdad en al menos una plataforma y dilo en la ficha.
- Si un enlace oficial funciona en el navegador pero la CI lo da por roto (la web bloquea a los robots), no lo
  quites: añádelo a [`.lycheeignore`](.lycheeignore) con su motivo y la fecha. Solo esa dirección exacta.

## Normas

¿Una norma no encaja? Abre un issue o un PR que **solo** toque `CLAUDE.md`. No se cambian normas dentro de
un PR de contenido.

## Etiquetas

`ficha`, `guia`, `infra`, `diseño`, `etica`, `retirada`, `normas`, una por fase (`F1`…`F6`) y una por
categoría (`cat:<slug>`).
