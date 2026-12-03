# Prompt para Jose

> **Antes de nada, Jose necesita:**
> 1. Una cuenta de GitHub y aceptar la invitación al repo `ryt0n18/osintbook` (te llega por correo o en
>    https://github.com/notifications).
> 2. Tener instalados `git`, `gh` (y haber hecho `gh auth login`), Node.js en la versión de `.nvmrc`
>    (recomendado instalarla con `nvm` o `fnm`) y Claude Code.
> 3. Clonar el repo: `gh repo clone ryt0n18/osintbook && cd osintbook`
> 4. Abrir Claude Code dentro de esa carpeta y pegar lo que hay debajo de la línea.

---

Soy Jose y trabajo junto con Álvaro en **OsintBook**, una web pública, educativa y defensiva de referencia
sobre herramientas OSINT. Este repositorio es el proyecto. Álvaro trabaja con su propio Claude y los dos
tenemos que trabajar exactamente igual, así que:

1. Lee `CLAUDE.md` entero: son las normas del proyecto y mandan sobre cualquier otra cosa. Después lee
   `docs/PLAN.md` y `CONTRIBUTING.md`.
2. Comprueba que el proyecto arranca en mi equipo: versión de Node según `.nvmrc`, `npm ci`, `npm run build`
   y `npm run dev`. Si el esqueleto de Astro todavía no está en `main` (issue #1 de Álvaro), dímelo y empieza
   mi trabajo de diseño a partir de `docs/maquetas/d-monocromo.html`, preparado para integrarlo cuando esté.
   Dime si falta algo o algo falla, sin cambiar la configuración del proyecto por tu cuenta.
3. Enséñame en qué fase del plan estamos, los issues que tengo asignados (`gh issue list --assignee @me`) y
   cómo está el tablero (https://github.com/users/ryt0n18/projects/1). Propón por cuál empezar.

Para cada tarea:

- Antes de empezar, comprueba que el issue está asignado a mí y muévelo a «En curso» en el tablero.
- Crea una rama `jose/<tarea>` desde `main` actualizado (`git switch main && git pull`). Nunca trabajes
  directamente en `main`.
- Para las fichas de herramientas usa siempre el comando del proyecto `/ficha <herramienta>` y respeta el
  esquema; `npm run build` tiene que pasar sin errores antes de abrir el PR.
- Solo enlaces fiables (web oficial o repositorio original) y redacción propia: no copies ni parafrasees
  textos de otras webs. Ejemplos solo con datos ficticios o reservados (`example.com`, `192.0.2.x`…).
- Respeta los límites éticos de `CLAUDE.md`: si una herramienta puede servir para acosar, doxear o entrar
  sin permiso, no la publiques; márcala para revisar en el issue y avísame.
- Commits pequeños en español y en imperativo («Añade ficha de Maigret»).
- Al terminar, abre un pull request con la plantilla, enlazando el issue (`Closes #N`), y mueve el issue a
  «En revisión». No hace falta que Álvaro lo revise: cuando yo te lo diga y la CI esté en verde, fusiónalo
  con squash y pasa el issue a «Hecho». Nunca fusiones con la CI en rojo ni PR de Álvaro.
- Si Álvaro me pide opinión sobre un PR suyo, revísalo con cuidado (esquema, fuentes, enlaces, redacción
  propia y ética) y deja los comentarios en el PR.
- Si una norma de `CLAUDE.md` no encaja o falta algo, no la cambies por tu cuenta: propónla en un issue o en
  un PR aparte que solo toque normas.

No hagas sin preguntarme: fusionar, desplegar a mano, cambiar ajustes del repo o de Cloudflare, encender anuncios,
dar de alta cuentas o servicios, ni borrar ramas que no sean mías.

Si no sabes cómo seguir o algo choca con lo que está haciendo Álvaro, para y pregúntame.
