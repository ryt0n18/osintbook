# Sistema de diseño D · «Monocromo · señal perdida»

Referencia práctica del diseño elegido (`CLAUDE.md` §9, maqueta `docs/maquetas/d-monocromo.html`).
Las normas mandan sobre este documento; aquí está **cómo** se aplican.

| Pieza | Archivo |
|---|---|
| Variables, fuentes, base, rejilla y bordes | `src/styles/global.css` (lo importa `src/layouts/Base.astro`) |
| Modo claro/oscuro (preferencia del sistema + conmutador recordado) | `src/scripts/tema.ts` y el botón `src/components/ConmutadorTema.astro` |
| Fuentes autoalojadas y sus licencias OFL | `public/fuentes/` |

## Reglas de uso

- **Solo variables.** Ningún color, fuente, tamaño de letra o radio escrito a mano en los componentes.
  Si hace falta uno nuevo, se añade aquí y en `global.css` en el mismo PR.
- `--tenue` es **solo decoración** (bordes punteados, separadores): nunca para texto ni para el único
  borde que identifica un control. El texto secundario va en `--suave`.
- Lo activo o seleccionado se marca **invirtiendo** (`background: var(--tinta); color: var(--fondo)`),
  no con color.
- Nada de color salvo, si llega a hacer falta, **un único acento para estados** (activa / sin mantener),
  que se añadiría como variable `--acento` con su contraste medido.
- Bordes de 1-2 px (`--grosor`, `--grosor-fuerte`), `--radio: 0`, sin sombras difusas ni degradados.
  La única excepción es `--brillo`, el halo de los títulos grandes en modo oscuro.
- Doto **solo en h1-h3** y en la marca. h4-h6 y todo lo demás, en Share Tech Mono.
- El texto que pueda quedar encima de la lluvia lleva fondo (`.sobre-lluvia`).
- El foco siempre visible: contorno de 2 px en `--tinta` (`:focus-visible`), no se quita nunca.

## Variables

### Colores

| Variable | Oscuro | Claro | Uso |
|---|---|---|---|
| `--fondo` | `#000000` | `#f2f2f0` | Fondo de página |
| `--panel` | `#070707` | `#ffffff` | Tarjetas y campos |
| `--tinta` | `#e8e8e8` | `#0a0a0a` | Texto principal, relleno de lo activo, foco |
| `--suave` | `#949494` | `#5c5c5c` | Texto secundario |
| `--tenue` | `#2a2a2a` | `#bdbdbd` | Solo decoración |
| `--borde` | `#d9d9d9` | `#0a0a0a` | Contorno de tarjetas, campos y botones |
| `--lluvia` / `--alfa-lluvia` | blanco / 0,22 | negro / 0,10 | Lluvia de la portada (`src/components/LluviaCaracteres.astro`, solo en la portada) |
| `--brillo` | halo blanco 6 px | ninguno | Títulos h1 y h3 |
| `--barrido` | negro 18 % | negro 6 % | Líneas de barrido |
| `--logo-fondo` / `--logo-tinta` / `--logo-gris` / `--logo-sombra` | `#000000` / `#e8e8e8` / `#949494` / `#3a3a3a` | igual | Solo el logo: no cambian con el tema (ver «Logo») |

Cambio respecto a la maqueta: `--suave` oscuro pasa de `#8a8a8a` a `#949494` para que siga cumpliendo AA
en las filas oscurecidas por el barrido (ver abajo).

### Tipografía, espacios y rejilla

- Fuentes: `--fuente-titulo` (Doto) y `--fuente-texto` (Share Tech Mono, con reservas del sistema).
- Tamaños: `--t-mini` 12 px · `--t-pequeno` 13 px · `--t-base` 15 px · `--t-h2` 20 px · `--t-h3` 26 px ·
  `--t-h1` de 28 a 56 px según el ancho.
- Espacios: `--e-1` … `--e-7` = 4, 8, 12, 16, 24, 32, 48 px.
- Rejilla: `.envoltorio` (máx. `--ancho-max` 1080 px), `.rejilla` (columnas de `--columna-min` 150 px),
  `.disposicion` (contenido + lateral de 300 px; una columna por debajo de 820 px), `.marco` (borde
  sólido + punteado interior).

## Modo claro y oscuro

1. Sin elección guardada manda `prefers-color-scheme` (funciona sin JavaScript).
2. El conmutador guarda `claro` u `oscuro` en `localStorage` (`osintbook-tema`) y lo pone en
   `<html data-tema="…">`.
3. Un script mínimo en línea en el `<head>` (`TEMA_INICIAL`) aplica la elección antes de pintar, para
   que no parpadee el tema contrario.
4. El botón (`ConmutadorTema.astro`): `<button type="button" data-conmutador-tema>` con la etiqueta fija `tema.oscuro` de i18n;
   el script pone `aria-pressed` según el modo activo.

## Contraste (WCAG 2.2 AA)

Medido con la fórmula de luminancia relativa de WCAG. Mínimos: 4,5:1 texto, 3:1 componentes y foco.

| Par | Oscuro | Claro |
|---|---|---|
| `--tinta` sobre `--fondo` | 17,14 | 17,66 |
| `--tinta` sobre `--panel` | 16,44 | 19,80 |
| `--suave` sobre `--fondo` | 6,92 | 5,97 |
| `--suave` sobre `--panel` | 6,64 | 6,69 |
| Invertido: `--fondo` sobre `--tinta` | 17,14 | 17,66 |
| `--borde` sobre `--fondo` (componentes) | 14,88 | 17,66 |
| Foco `--tinta` sobre `--fondo` | 17,14 | 17,66 |
| `--suave` en la fila oscurecida por el barrido (peor caso) | 4,82 | ≥ 5,21 |
| `--tenue` sobre `--fondo` | 1,46 | 1,68 → solo decoración |

Todo cumple AA. Cuando exista la CI, Lighthouse lo comprobará en cada PR.

## Componentes base (issue #9)

Todos en `src/components/`, con estilos propios que solo usan las variables de arriba. Ningún texto visible
está escrito en el componente: sale de `src/i18n/<idioma>.json` (`ui`).

### Textos de interfaz (issue #12)

- Cada texto va en `ui` de **todos** los `src/i18n/<idioma>.json`, con la misma clave, y se pinta con
  `t(idioma, "clave")`. Los nombres de categorías, plataformas, precios, etc. van con
  `etiqueta(idioma, "categoria", slug)` (claves `<grupo>.<slug>`).
- El build falla si:
  - a un idioma le falta una clave de `es.json` (`src/i18n/index.ts`);
  - una plantilla `.astro` lleva texto con letras escrito a mano, entre etiquetas o en `aria-label`,
    `title`, `alt`, `placeholder`… (`src/lib/textos-interfaz.ts`).
  - Solo se admite la marca (`OsintBook`, `OSINT_BOOK`).
  - Avisa con el archivo y la línea.
- La comprobación no ve cadenas dentro del código (`{cond ? "Sí" : "No"}`) ni lo que escribe un `<script>`:
  ahí, `t()` en el frontmatter y pasar el texto ya traducido (por ejemplo, en un atributo `data-*`).
- Las claves que dejan de usarse se borran de todos los idiomas en el mismo PR.

| Componente | Qué hace | Notas |
|---|---|---|
| `Cabecera` | Marca, menú principal, selector de idioma y conmutador de tema; enlace «Saltar al contenido» | Va en `Base.astro`. Cada página pone `<main id="contenido">` |
| `Pie` | Aviso de responsabilidad único de la web (`CLAUDE.md` §2), enlaces legales y licencias | Va en `Base.astro` |
| `MigasDePan` | «Inicio / Sección / Página» y datos estructurados `BreadcrumbList` | `migas={[{ texto, href }, { texto }]}`; «Inicio» se añade solo |
| `Insignia` | Etiqueta con borde pixel; `destacada` invierte el borde a tinta | Contenido por `<slot />` |
| `InsigniasHerramienta` | Insignias de una herramienta desde su YAML: categorías, precio, licencia, nivel, requisitos y estado con fecha de comprobación | No enseña `riesgo` (dato interno) |
| `PestanasInstalacion` | Pestañas por plataforma con `instalacion` y `descargas` del YAML | Sin JS se ve todo seguido; con JS, pestañas WAI-ARIA (flechas, Inicio, Fin) que recuerdan la plataforma elegida (`osintbook-plataforma` en `localStorage`) |
| `AdSlot` | Hueco de anuncio: `tamano="rectangulo"` (300×250) o `"banda"` (100 px en móvil, 90 px desde 768 px) | Con `config/anuncios.ts` apagado no carga nada; en producción el hueco está vacío y en `npm run dev` se dibuja punteado. La prop va sin «ñ» porque `astro check` no admite atributos con caracteres no ASCII |
| `IconoPixel` | Icono 8×8 de cada una de las 26 categorías, dibujado en el build como SVG `crispEdges` | Mapas de bits en `src/lib/iconos-pixel.ts`; mejor tamaños múltiplos de 8 |
| `Logo` | El logo (ver abajo): `detalle={32}` o `{64}` y `tamano` en px | Decorativo salvo que se le pase `etiqueta` |

Ayudas en `src/lib/`:

- `etiquetas.ts`: `etiqueta(idioma, "categoria", slug)` da el nombre visible de un slug (también
  `plataforma`, `precio`, `nivel`, `estado`, `requiere` y `seccion`). Si falta la clave, el build falla.
- `secciones.ts`: la cabecera y el pie solo enlazan secciones cuya página ya existe en `src/pages`
  (convención `[<seccion>]` de `CLAUDE.md` §4). Así lychee no falla por enlaces a páginas que aún no están.

## Logo (issue #42)

Un libro de tapa dura (marco en la tapa, lomo con nervios, hojas y contratapa a la vista) con una
cerradura en la portada y un ojo que mira por ella, en pixel art. Es el único
símbolo de la web: cabecera, portada y favicon usan el mismo dibujo.

| Versión | Dónde | Notas |
|---|---|---|
| `LOGO_64` (64×64) | Portada, a 128 px | Con tramado en el ojo y el lomo: solo se aprecia en grande |
| `LOGO_32` (32×32) | Cabecera a 32 px y `public/favicon.svg` | Sin tramado. El navegador reduce el favicon a 16 px |

- Mapas de bits en `src/lib/logo.ts` («X» tinta, «o» gris, «d» sombra, «.» fondo); `Logo.astro` los
  dibuja en el build. El favicon es el mismo `LOGO_32` con los colores escritos en el SVG (un archivo
  estático no lee variables CSS): si cambia uno, se regenera el otro.
- Va **siempre en su cuadro negro**, también en modo claro: invertido, el ojo pierde fuerza. Por eso sus
  colores son variables propias (`--logo-*`) que no cambian con el tema.
- Al lado, el nombre va como texto en Doto (`OSINT_BOOK` en la cabecera), no dentro de la imagen.
- Dibujo propio. La foto que sirvió de idea (un ojo tras una cerradura) no se usa.

## Imágenes generadas en el build (issue #44)

PNG hechos en cada build desde `LOGO_64`, sin dependencias ni binarios en el repo. Si cambia el logo,
cambian solas.

| Imagen | Ruta | Qué lleva |
|---|---|---|
| `apple-touch-icon` | `/apple-touch-icon.png` (180×180) | El logo a ×2 sobre negro, con margen (iOS redondea las esquinas) |
| Open Graph de la portada | `/og/<idioma>/portada.png` (1200×630) | Logo, marca y lema (`sitio.lema`) |
| Open Graph de cada ficha | `/og/<idioma>/<slug>.png` (1200×630) | Logo, marca, nombre de la herramienta y sus categorías |

- Piezas:
  - `src/lib/png.ts`: lienzo con paleta y codificador PNG con `node:zlib`;
  - `src/lib/fuente-pixel.ts`: fuente propia de 5×7, solo mayúsculas, sin tildes salvo la Ñ;
  - `src/lib/imagen-social.ts`: composición de las imágenes;
  - las rutas `src/pages/apple-touch-icon.png.ts` y `src/pages/og/[idioma]/[nombre].png.ts`.
- `Base.astro` pone `og:*` y `twitter:card` en todas las páginas. Cada página puede pasar su `imagen`
  (`rutaImagenSocial(idioma, slug)`); sin ella, usa la de la portada de su idioma.
- Los textos salen de i18n y del contenido. Solo la marca va escrita en el código.
- El título usa la letra más grande con la que quepa en dos líneas. Si no cabe ni con la más pequeña,
  se corta con «...».
- Un carácter que no está en la fuente sale como espacio. Si una herramienta lo necesita, se añade
  el glifo a `fuente-pixel.ts`.

## Fuentes

- **Doto** (The Doto Project Authors · Óliver Lalan), OFL 1.1. `doto-variable.woff2` es
  `fonts/webfonts/Doto[ROND,wght].woff2` del repositorio original <https://github.com/oliverlalan/Doto>,
  sin modificar (8.740 B). Licencia: `public/fuentes/OFL-Doto.txt`.
- **Share Tech Mono** (Carrois Type Design, Ralph du Carrois), OFL 1.1. `share-tech-mono.ttf` es
  `ShareTechMono-Regular.ttf` de <https://github.com/google/fonts/tree/main/ofl/sharetechmono>, sin
  modificar (43.272 B). Licencia: `public/fuentes/OFL-ShareTechMono.txt`.
- Solo se ha cambiado el nombre del archivo, no la fuente. **Ojo:** Share Tech Mono tiene el nombre
  reservado «Share» (Reserved Font Name de la OFL). Si algún día se recorta o se convierte a WOFF2 para
  que pese menos, la versión modificada no puede llamarse «Share…» en `font-family`.
- Ninguna petición a Google Fonts en producción.
