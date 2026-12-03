---
description: Investiga una herramienta OSINT y crea o actualiza su ficha siguiendo el esquema del proyecto
argument-hint: <nombre o URL de la herramienta>
---

Crea o actualiza la ficha de la herramienta **$ARGUMENTS** siguiendo `CLAUDE.md` (§2 ética, §5 esquema,
§6 redacción, §7 datos de ejemplo, §8 enlaces). Pasos, en este orden:

1. **Rama**: si estás en `main`, crea `<persona>/ficha-<slug>` desde `main` actualizado (pregunta el nombre de
   la persona si no lo sabes). Comprueba que hay un issue para esta ficha asignado a quien trabaja contigo.
2. **¿Es apta?** Busca la herramienta en `docs/descartes.md` y en `docs/investigacion/herramientas.csv`
   (`apto`, `motivo_no_apto`). Aplica `CLAUDE.md` §2. Si no es apta o hay dudas, **para** y explica por qué.
3. **Fuentes originales**: localiza la web oficial y el repositorio original (no forks, mirrors ni webs de
   descargas). Si es un repo de GitHub, consulta con `gh api repos/<dueño>/<repo>` la fecha del último push,
   si está archivado, la licencia y la última release.
4. **Documentación oficial**: lee el README o la documentación de instalación y uso. Saca de ahí los comandos
   de instalación de cada plataforma, con el enlace exacto como `fuente`. No inventes comandos.
5. **Prueba**: si se puede instalar y ejecutar en este equipo sin cuentas de pago ni riesgos, hazlo con datos
   ficticios (§7) y anota la versión y el sistema. Si no se puede, dilo en el PR.
6. **YAML** `src/content/herramientas/<slug>.yaml` con todos los campos del esquema; `comprobada` = hoy.
   Elige `riesgo` (bajo/medio/alto) pensando en el peor uso realista.
7. **Textos** `src/content/fichas/es/<slug>.md` y `src/content/fichas/en/<slug>.md` con los apartados de
   §5.2, redactados desde cero en cada idioma (no traducción literal). Nada de texto copiado del README.
8. **Tutoriales**: busca 2-6 tutoriales de calidad (vídeo o texto, en varios idiomas), de autores
   reconocibles y recientes; añádelos al YAML con su idioma.
9. **Relacionadas y alternativas**: solo slugs que existan o que estén en un issue abierto.
10. **Valida**: `npm run build`. Corrige hasta que pase.
11. **Resumen** para la persona: qué has hecho, qué has probado, qué no has podido comprobar, y propuesta de
    mensaje de commit. No hagas commit, push ni PR sin que te lo pida.
