# Prompt para hacer fichas por tandas

> Para Jose (o Álvaro) con su Claude Code abierto en la carpeta del repo. Pega lo que hay debajo de la línea
> y cambia `<PERSONA>` por `jose` o `alvaro`. Cada vez que quieras otra tanda, vuelve a pegarlo.
>
> **Reparto para no pisarnos:** Jose saca las herramientas de la **reserva** (`docs/investigacion/colecciones.csv`);
> Álvaro, de la **criba** (`docs/investigacion/osint-framework.csv`) y de sus tandas ya abiertas. Si alguien
> cambia el reparto, se cambia aquí.

---

Soy `<PERSONA>` y vamos a hacer **una tanda de 10 fichas** de OsintBook. Sigue estos pasos en orden.

## 1. Antes de empezar

1. Lee `CLAUDE.md` entero (normas **v1.2**: el §2 admite herramientas de uso delicado con condiciones) y
   `.claude/commands/ficha.md`, que es el método para cada ficha.
2. `git switch main && git pull`. Prepara Node (`.nvmrc`) y `npm ci` si hace falta.
3. Mira qué está ya cogido, para no repetir:
   - tareas abiertas de fichas: `gh issue list --label ficha --state open`;
   - propuestas abiertas: `gh pr list --state open`;
   - fichas publicadas: `src/content/herramientas/*.yaml` (compara por nombre, web y repo).

## 2. Elegir las 10 herramientas

- **Jose:** de `docs/investigacion/colecciones.csv`, de arriba abajo (ya está ordenada: primero las vivas que
  salen en más colecciones y con más estrellas). **Álvaro:** las candidatas pendientes de
  `docs/investigacion/osint-framework.csv`, de prioridad alta a baja.
- Solo filas con `estado: pendiente` y `revision` `viva`, `bloquea-robots` o `sin-mantener`. Salta las
  `caida` y `archivada`.
- Salta lo que **no es una herramienta**: listas «awesome», blogs, artículos, guías, cursos, libros, podcasts,
  canales o cuentas de redes sociales.
- Salta lo que ya está fichado o cogido (paso 1.3), aunque tenga otro nombre.
- Si la fila lleva `aviso: revisar-etica`, compruébala con el §2 antes de elegirla.
- Intenta que la tanda reparta bien las categorías: las flojas (teléfonos, dark web, Wi-Fi y radio,
  filtraciones, transporte) primero.

Crea la tarea en GitHub y ponla en el tablero:

```bash
gh issue create --title "Fichas tanda <PERSONA>-<N>" --label ficha --label F2 --assignee @me \
  --body "<lista de las 10 herramientas con su URL>"
gh project item-add 1 --owner ryt0n18 --url <url-de-la-tarea>
```

`<N>` es el siguiente número libre de tus tandas (mira las tareas «Fichas tanda <PERSONA>-…»). Pon la tarea
en «En curso» en el tablero.

## 3. Hacer las fichas

- Rama `<PERSONA>/fichas-tanda-<N>` desde `main` actualizado.
- Cada herramienta, con los pasos de `.claude/commands/ficha.md` (fuentes oficiales, documentación, prueba con
  datos ficticios si se puede, YAML, textos `es` y `en`, tutoriales comprobados, relacionadas). Si tienes
  subagentes, reparte las herramientas entre varios (3-5 por subagente) y revisa tú lo que entreguen.
- **Calidad** (lo que más se ha tenido que corregir en tandas anteriores):
  - Nada sin fuente oficial. Lo no comprobado no se publica como hecho; si un dato no se puede confirmar, se
    quita o se dice de forma neutra («la web no indica el precio»).
  - **Nada del proceso dentro de la ficha**: ni «no pudimos probarlo», ni «we could not verify», ni «en
    nuestra prueba…». Eso va en la propuesta (PR), no en la web.
  - Sin enlaces internos escritos a mano; las relacionadas y alternativas van en el YAML.
  - `titulo` y `descripcion` entre comillas; `descripcion` de 155 caracteres como mucho.
  - Si trata datos de personas: `riesgo: alto`, ejemplo con datos ficticios (§7) o sobre uno mismo, y nunca
    datos reales de terceros.
  - No abras el navegador del usuario, no crees cuentas ni pagues nada.
- **Se puede dejar fuera** una herramienta solo si está muerta, es la misma que otra ficha, o es stalkerware,
  un volcado de datos descargable, un enlace `.onion` concreto o una herramienta de ataque (malware, RAT,
  explotación). En la reserva, cambia su `estado` a `descartada` en `colecciones.csv` y explica el motivo en la
  propuesta. Si no puedes probarla (pide cuenta, es de pago, bloquea robots), **hazla igual** con la
  documentación oficial y un ejemplo paso a paso sin salida.
- Si la tanda se queda corta por descartes, complétala con las siguientes de la lista.

## 4. Comprobar y entregar

1. `npm run check` y `npm run build` sin errores.
2. Commits pequeños en español («Añade fichas de la tanda jose-3»).
3. Propuesta (PR) hacia `main` con `Closes #<tarea>` en la primera línea, etiquetas `ficha` y `F2`, y en el
   cuerpo: fichas creadas, las dejadas fuera con su motivo y los datos que no se pudieron comprobar. Mueve la
   tarea a «En revisión».
4. Cuando el revisor automático (CI) esté en verde, fusiona con squash y pasa la tarea a «Hecho». Si falla,
   mira el motivo; si es un enlace que funciona en el navegador pero da timeout o error 5xx una y otra vez,
   añádelo a `.lycheeignore` con su motivo. Nunca fusiones con la CI en rojo ni propuestas de la otra persona.
5. Dime en pocas líneas: cuántas fichas, cuáles se quedaron fuera y por qué, y qué dudas hay. El panel
   (`/panel/` en la web) se actualiza solo.
