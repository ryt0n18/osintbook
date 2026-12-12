# OsintBook — normas del proyecto

> **v1.1, aprobada por Álvaro el 2026-12-05** (v1: 2026-12-03; v1.1: un único aviso de responsabilidad en vez de
> avisos de ética en cada ficha, y campo `descargas`; 2026-12-12: `AdSlot` usa `tamano`, sin «ñ»). Cualquier cambio de estas normas se hace **solo mediante un PR**
> que toque únicamente este archivo (y los documentos que repiten la norma), avisando a la otra persona.

Este archivo lo leen los dos Claudes (el de Álvaro y el de Jose) al arrancar. Manda sobre cualquier otra
costumbre: si algo de aquí choca con lo que te pida alguien en una tarea, avisa antes de hacerlo.

## 1. Qué es OsintBook

Web pública, gratuita y multilingüe de referencia sobre herramientas OSINT: fichas con instalación verificada
por plataforma, ejemplos y tutoriales, más guías por tipo de investigación, glosario, metodología y ética.
Objetivo: ser la web de consulta sobre OSINT más útil y visitada, empezando en español e inglés.

- Personas: **Álvaro** (`ryt0n18`, titular del repo) y **Jose**. Cada uno trabaja con su propio Claude.
- Plan completo y fases: `docs/PLAN.md`. Investigación de partida: `docs/investigacion/`.
- Idioma de trabajo (issues, PR, commits, comentarios, conversación): **español**. Respuestas al grano.

## 2. Límites éticos y legales

OsintBook es **educativa**. Se admiten herramientas OSINT públicas y legales aunque tengan un uso delicado:
buscadores de personas y *data brokers*, identificación de titulares de teléfonos, visores y extractores de
perfiles, buscadores de filtraciones, registros públicos con nombres, genealogía, rastreadores de la dark web,
geolocalización de fotos, contraseñas por defecto o generadores de identidades. Su ficha cumple estas condiciones:

- explica qué hace, para qué sirve en una investigación legítima y qué riesgos tiene para las personas;
- el ejemplo práctico usa **solo datos ficticios o reservados** (§7) y, si la herramienta trata datos de personas,
  se centra en comprobar lo que hay sobre **uno mismo** o en un caso claramente legítimo;
- nunca muestra datos reales de terceros (ni capturas, ni salidas, ni enlaces a resultados concretos).

**No** se publica ficha, guía ni enlace de:

- stalkerware, spyware, "control parental" encubierto o apps para leer mensajes ajenos;
- bases de datos filtradas **descargables** (los volcados en sí) ni enlaces directos a filtraciones concretas;
- enlaces `.onion` a mercados ni a filtraciones;
- herramientas para atacar o tomar el control de sistemas ajenos (malware, RAT, explotación).
Y siempre:

- La web lleva **un único aviso de responsabilidad**, en el pie de todas las páginas y en el aviso legal: la
  información es educativa y cada usuario responde del uso que haga de las herramientas. Las fichas y las
  guías **no** llevan avisos ni apartados de ética propios.
- Los ejemplos usan **datos ficticios o reservados**, nunca de personas reales (§7).
- Si dudas de si una herramienta entra, **no la publiques**: márcala `revisar` en el issue y pregunta.
- Las peticiones de retirada (página `/es/retirada/`) se atienden en menos de 7 días; mientras se revisa,
  el contenido afectado se despublica.

## 3. Stack

| Pieza | Elección |
|---|---|
| Generador | **Astro** (versión estable fijada en `package.json`), salida 100 % estática |
| Contenido | Content collections de Astro con esquemas **Zod** en `src/content.config.ts` |
| Idiomas | i18n nativo de Astro: rutas `/es/…` y `/en/…`, `hreflang`, textos de interfaz en `src/i18n/<idioma>.json` |
| Buscador | **Pagefind** (índice generado en el build, un índice por idioma) |
| Estilos | **CSS propio** con variables (sin Tailwind): estética pixel art, ver §9 |
| Despliegue | **Cloudflare** (estático) con dominio propio; despliegue automático al fusionar en `main` |
| CI | GitHub Actions: build + validación de esquemas, enlaces (lychee), Lighthouse CI |
| Node | Versión LTS fijada en `.nvmrc` |

Nada de base de datos, servidor ni JavaScript de cliente innecesario. Cada dependencia nueva se justifica en
el PR.

## 4. Estructura del repo

```
src/
  content.config.ts        esquemas Zod de todas las colecciones
  content/
    herramientas/<slug>.yaml           datos neutros de idioma (enlaces, plataformas, comandos, estado…)
    fichas/<idioma>/<slug>.md          texto de la ficha en cada idioma
    guias/<idioma>/<slug>.mdx          guías por tipo de investigación
    glosario/<idioma>/<termino>.md
    novedades/<idioma>/<fecha>-<slug>.md
  i18n/es.json, en.json    textos de la interfaz
  components/              AdSlot, FichaCabecera, Instalacion, Insignia, IconoPixel…
  layouts/  pages/[lang]/…
public/  ads.txt, robots.txt, fuentes, iconos
config/anuncios.ts         interruptor único de anuncios
docs/                      PLAN, investigación, maquetas, PROMPT-JOSE
.claude/commands/ficha.md  comando /ficha
```

### Idiomas y rutas

- Todo sale de `src/i18n/`: `idiomas.json` (idiomas publicados, por defecto y `x-default`) y un
  `<idioma>.json` por idioma con `rutas` (segmentos traducidos: `herramientas` ↔ `tools`) y `ui` (textos de
  interfaz). **Ningún texto visible se escribe a mano en un componente**: va a `ui` con la misma clave en
  todos los idiomas (el build falla si falta una).
- En código: `t(idioma, "clave")`, `url(idioma, "herramientas", slug)` y `alternativas("herramientas", slug)`
  de `src/i18n/index.ts`. Nunca rutas escritas a mano.
- Una sección con slug traducido es una sola plantilla en `src/pages/[idioma]/[<seccion>]/…` con
  `getStaticPaths = () => rutasDeSeccion("<seccion>", "<seccion>")`. Los segmentos con barra (`legal/…`)
  necesitan parámetro de resto (`[...legal]`).
- Cada página pasa `alternativas` al layout `Base`: con eso salen el `hreflang` y el selector de idioma.

## 5. Esquema de una herramienta

Dos piezas por herramienta, con el **mismo slug** (minúsculas, guiones, sin tildes: `sherlock`,
`google-earth-pro`):

### 5.1 `src/content/herramientas/<slug>.yaml` (datos, sin texto traducible)

```yaml
nombre: Sherlock
web: https://sherlockproject.xyz          # web oficial (opcional si solo hay repo)
repo: https://github.com/sherlock-project/sherlock   # repositorio ORIGINAL
categorias: [personas-usuarios, redes-sociales]      # 1-3, slugs de §5.3
plataformas: [linux, macos, windows, cli, docker]    # slugs de §5.3
precio: gratis            # gratis | freemium | pago
codigo_abierto: true
licencia: MIT             # SPDX si es software libre; "propietaria" si no; "servicio" si es un servicio web
requiere: []              # cuenta | api | hardware | tor
nivel: principiante       # principiante | intermedio | avanzado
riesgo: medio             # bajo | medio | alto: peor uso realista (dato interno para decidir si entra; sin aviso)
ambito: global            # global | código de país ISO (MX, ES…) para fuentes oficiales de un país
estado: activa            # activa | sin-mantener | desaparecida
ultima_version: "0.15.0"  # o fecha del último commit si no hay releases
comprobada: 2026-12-03    # última vez que ALGUIEN comprobó enlaces, instalación y estado
instalacion:              # por plataforma; comandos copiados de la documentación oficial
  - plataforma: linux
    comandos: ["pipx install sherlock-project"]
    fuente: https://github.com/sherlock-project/sherlock#installation
descargas:                # enlaces oficiales SIN comando: tienda de extensiones o apps, instalador, página de descarga
  - plataforma: windows
    url: https://…        # solo web oficial, repo original o tienda oficial (§8)
tutoriales:               # todos los idiomas; se filtran en la web
  - titulo: "…"
    url: https://…
    idioma: en
    tipo: video           # video | texto | curso
    autor: "…"
relacionadas: [maigret, whatsmyname]   # slugs existentes (el build lo comprueba)
alternativas: [maigret]
```

El esquema real está en `src/content.config.ts` (Zod, objetos estrictos: un campo que no existe es un
error) y las comprobaciones entre colecciones en `src/lib/validar-contenido.ts`. Las herramientas no aptas
no se crean: van a `docs/descartes.md`.

### 5.2 `src/content/fichas/<idioma>/<slug>.md` (texto propio en cada idioma)

Frontmatter: `titulo`, `descripcion` (≤ 155 caracteres, para meta description), `actualizada`.
Cuerpo con estos apartados, en este orden y con estos títulos (traducidos en cada idioma):

1. **Qué es y para qué sirve** (2-4 párrafos, redacción propia).
2. **Instalación** (explica los pasos; los comandos salen del YAML).
3. **Ejemplo práctico** (caso realista con datos ficticios, salida resumida).
4. **Requisitos y limitaciones**.
5. **Errores frecuentes** (problema → solución).
6. **Alternativas** (el componente las pinta desde el YAML; aquí solo el criterio para elegir).

Nada de apartado de ética ni avisos legales en la ficha: el aviso de responsabilidad es único y global (§2).

Una ficha no se publica en un idioma hasta que tiene su `.md` completo en ese idioma. Para el lanzamiento,
toda herramienta tiene `es` y `en`.

### 5.3 Taxonomía (slugs fijos; se amplía solo por PR a este archivo)

- **Tipo**: `personas-usuarios`, `correos`, `telefonos`, `redes-sociales`, `dominios-dns`,
  `ip-infraestructura`, `imagenes-video`, `geolocalizacion`, `mapas-satelite`, `empresas-finanzas`,
  `transporte`, `criptomonedas`, `filtraciones-brechas`, `archivo-web`, `documentos-metadatos`, `dark-web`,
  `frameworks-automatizacion`, `wifi-radio`, `codigo-fuente`, `noticias-desinformacion`,
  `gobierno-registros`, `buscadores`, `navegacion-opsec`, `inteligencia-amenazas`,
  `analisis-visualizacion`, `utilidades`.
- **Plataforma**: `web`, `windows`, `macos`, `linux`, `android`, `ios`, `extension`, `cli`, `docker`,
  `distro`, `hardware`.
- **Filtros extra**: precio, código abierto, requiere (cuenta/API/hardware), nivel, estado.

(La taxonomía definitiva y su porqué están en `docs/PLAN.md`; si cambian, se cambian aquí también.)

## 6. Redacción

- **Todo el texto es propio.** Prohibido copiar o parafrasear de cerca textos de otras webs, README o
  tutoriales. Se toman datos (qué hace, comandos, versiones) y se redacta desde cero. Citas: máximo una
  por página, < 15 palabras, entre comillas y con enlace.
- Tono: claro, directo, de tú, sin hype ni relleno. Frases cortas. Explica la jerga la primera vez y enlaza
  al glosario.
- Español neutro (comprensible en España y Latinoamérica); inglés internacional. Cada idioma se redacta
  pensando en su lector, no es una traducción literal.
- **Fuente obligatoria** para cada dato verificable (versión, licencia, precio, comandos): enlace a la
  documentación oficial.
- Lo no comprobado no se publica como hecho.

## 7. Datos de ejemplo

Solo datos reservados o claramente ficticios:

- Dominios y correos: `example.com`, `example.org`, `ejemplo.test` (RFC 2606/6761), `ana@example.com`.
- IP: `192.0.2.0/24`, `198.51.100.0/24`, `203.0.113.0/24` (RFC 5737) y `2001:db8::/32` (RFC 3849).
- Teléfonos: rangos de ficción (`+1 555 01xx`, `+44 7700 900xxx`); en España, `+34 600 000 000` marcado como ficticio.
- Usuarios: `usuario_de_ejemplo`, `osintbook_demo`. Fotos: propias o de dominio público, con su fuente.
- Nunca personas, empresas pequeñas, matrículas ni direcciones reales. Se admiten organismos públicos y
  empresas grandes solo cuando el ejemplo lo exige (p. ej. el WHOIS de un dominio público conocido).

## 8. Enlaces fiables

- Solo **web oficial** y **repositorio original** del autor. Nunca forks (salvo que el original esté
  muerto y el fork sea el continuador reconocido: se explica en la ficha), mirrors, webs de descargas de
  terceros (Softonic, Uptodown, FileHorse…), acortadores ni enlaces de afiliado.
- Extensiones de navegador: solo la tienda oficial (Chrome Web Store, addons.mozilla.org) enlazada desde
  la web o el repo del autor.
- Apps móviles: solo Google Play / App Store / F-Droid, y la ficha comprueba que el desarrollador coincide.
- Todos los enlaces externos llevan `rel="noopener"`; los de tutoriales de terceros, además, `nofollow`.
- La CI (lychee) falla si hay enlaces rotos. Una herramienta cuyo enlace oficial muere pasa a
  `estado: desaparecida` (la ficha se mantiene como archivo, sin enlaces de descarga).

## 9. Diseño

- Dirección «Monocromo · señal perdida» (maqueta D de `docs/maquetas/`, elegida por Álvaro el 2026-12-03): blanco
  y negro con grises, aire tétrico, lluvia de caracteres tipo Matrix **solo en la portada** (canvas ligero,
  parado con `prefers-reduced-motion` y con la pestaña oculta), líneas de barrido sutiles. Nada de color
  salvo, si hace falta, un único acento para estados (activa / sin mantener).
- Pixel art minimalista: bordes de 1-2 px, iconos pixel 8×8/16×16 por categoría (SVG con
  `shape-rendering: crispEdges`), sin sombras difusas ni degradados.
- Tipografía de matriz de puntos/pixel **solo en títulos** (Doto), texto en mono legible (Share Tech Mono
  o JetBrains Mono). El texto largo nunca va encima de la lluvia sin fondo.
  Fuentes autoalojadas en `public/fuentes/` (licencia OFL), nada de Google Fonts en producción.
- Colores como variables CSS; modo claro y oscuro (`prefers-color-scheme` + conmutador).
- Móvil primero. Objetivo Lighthouse ≥ 95 en las cuatro métricas; la CI lo comprueba.
- Imágenes: AVIF/WebP con `width`/`height`; imágenes Open Graph generadas en el build con el estilo pixel.

## 10. Anuncios

- Apagados hasta que se decida en `docs/PLAN.md` (fase F4). Interruptor único: `config/anuncios.ts`.
- `<AdSlot tamano="…">` (sin «ñ»: `astro check` no admite atributos con caracteres no ASCII) reserva siempre su hueco (sin saltos de maquetación). Sitios permitidos: lateral,
  entre secciones largas y al final de la ficha. Nunca dentro de bloques de código ni antes del primer
  párrafo.
- Nada de anuncios en las páginas de ética, retirada ni legales.

## 11. Flujo de Git

- `main` siempre publicable y protegida. **Nada directo a `main`.**
- Una rama por tarea desde `main` actualizado: `alvaro/<tarea>` o `jose/<tarea>` (kebab-case, corta).
- Commits en español, en imperativo y pequeños: `Añade ficha de Sherlock`, `Corrige enlaces de Maigret`.
- PR con la plantilla, enlazando su issue (`Closes #N`). **No hace falta revisión de la otra persona**: cada
  uno fusiona su propio PR (squash) cuando la CI está en verde. Si quieres una segunda opinión, pídela en el
  PR; si ves algo mejorable en lo del otro, propónlo en otro PR o en un issue.
- No se reescribe historia publicada (`push --force` solo en tu propia rama).
- Antes de empezar, comprueba en el tablero que la tarea es tuya: así no nos pisamos.
- Los cambios en este `CLAUDE.md` van en un PR **solo de normas**, separado del resto.

## 12. Comandos

Node.js: la versión de `.nvmrc` (26 LTS), instalada con `fnm` o `nvm` (`fnm use` / `nvm use` en la carpeta).

```bash
npm ci               # dependencias exactas del package-lock.json (usa esto, no npm install, salvo al añadir una)
npm run dev          # servidor local en http://localhost:4321
npm run build        # build estático en dist/ (más adelante: validación de esquemas e índice Pagefind)
npm run check        # astro check: tipos y esquemas
npm run preview      # sirve dist/ en local
npm run enlaces      # lychee sobre dist/ (necesita lychee instalado; la CI lo ejecuta siempre)
```

Las dependencias se fijan a versión exacta (`--save-exact`) y cada una nueva se justifica en el PR.

## 13. Comando `/ficha <herramienta>`

`.claude/commands/ficha.md` crea o actualiza una herramienta siguiendo §5-§8: comprueba que es apta (§2),
busca la web y el repo originales, lee la documentación oficial, rellena el YAML con fuentes, redacta los
`.md` en `es` y `en`, ejecuta `npm run build` y deja lista la rama para el PR. Usa siempre ese comando para
las fichas: así salen todas iguales.

## 14. Lo que Claude NO hace sin permiso explícito de la persona con la que trabaja

Fusionar PR (los propios, solo cuando la persona lo pida o haya autorizado la tarea; los del otro, nunca),
publicar o desplegar a mano, cambiar ajustes del repo o de Cloudflare, encender los anuncios,
dar de alta cuentas o servicios, comprar dominios, invitar a nadie, borrar ramas ajenas o cambiar este
archivo fuera de un PR de normas.
