# OsintBook — plan del proyecto

> **v1 · aprobado por Álvaro el 2026-12-03.** Basado en la investigación de
> `docs/investigacion/` (informes por idioma/región, listas de referencia, SEO, verificaciones técnicas y `herramientas.csv` con 538 herramientas).
> Los datos que no se pudieron comprobar están marcados `sin verificar` en esos informes.

## 0. Decisiones que necesito que apruebes

1. **Stack**: Astro 7 + content collections (Zod) + Pagefind + CSS propio, desplegado en **Cloudflare
   Workers con static assets** (no Pages). → §4
2. **Repo público** `ryt0n18/osintbook`, código **MIT** y contenido **CC BY-SA 4.0**. → §9
3. **Ficha en dos piezas**: datos neutros (YAML) + texto por idioma (Markdown). → §3
4. ✅ **Dirección visual (elegida 2026-12-03)**: la maqueta **D · Monocromo** (blanco y negro, tétrica, lluvia de caracteres tipo
   Matrix), según lo que pediste; A, B y C quedan como alternativas en `docs/maquetas/`. → §6
5. **AdSense** a nombre de una persona **mayor de edad** (padre/madre/tutor o Jose si lo es), y no antes de
   tener el contenido mínimo de §8. → §8
6. **Dominio**: comprarlo en Cloudflare Registrar cuando llegue la fase F4 (lo compras tú). → §4

---

## 1. Competencia y huecos

### Lo que hay (resumen de `docs/investigacion/`)

| Referente | Qué es | Límite que aprovechamos |
|---|---|---|
| OSINT Framework (~1,1 M visitas/mes, Similarweb oct-2026; MIT) | Árbol de ~1.170 enlaces | Solo enlaces: sin instalación, ejemplos, estado ni ética |
| awesome-osint (31,6k ★, CC BY-SA 4.0) | Lista Markdown enorme | Sin fichas; muchas entradas muertas o sin mantener |
| Bellingcat Toolkit (GitBook, sin licencia) | Fichas cortas, buen enfoque periodístico | Solo inglés, sin instalación por sistema; no reutilizable (solo enlazar) |
| IntelTechniques (viva, panel actualizado 2026-08) | Herramientas web + libro de pago | Cerrado, en inglés, sin explicación por herramienta |
| Cyber Detective (9,3k ★, GPL-3.0), Malfrat's map (MPL-2.0) | Listas/mapas | Igual: enlaces sin contexto |
| OSINT Curious (cerrado en 2023), Week in OSINT (dudoso) | Blog/newsletter | Comunidad anglófona sin relevo claro |
| Español: Osintomático, C1b3rWall, LISA, Security Art Work, Maldita/Newtral/Chequeado | Congresos, cursos de pago, verificación | **No existe un directorio de herramientas en español** |
| Portugués: OSINT Brazuca (MIT, 2,9k ★) | Fuentes oficiales por país (Brasil) | Modelo a imitar; no hay equivalente hispano |
| Ruso/ucraniano, chino, árabe/turco/persa, alemán, polaco, nórdicos | Blogs, listas sueltas, verificadores | Ningún directorio estructurado con fichas y aviso legal en esos idiomas |

### Huecos que vamos a ocupar (por orden de prioridad)

1. **Ficha útil, no solo enlace**: instalación verificada por sistema, ejemplo práctico, errores frecuentes y
   alternativas. Nadie lo hace a escala.
2. **Estado de mantenimiento comprobado** con fecha: muchas herramientas clásicas están muertas (Twint
   archivado en 2023, WhatsMyName archivado, Holehe sin commits desde 2024…) y las listas no lo dicen.
3. **Fichas limpias y prácticas**: solo lo técnico, sin avisos en cada ficha. Un único aviso de responsabilidad
   global (pie y aviso legal): cada usuario responde del uso que haga de las herramientas.
4. **Español nativo** primero (las listas en español son traducciones corporativas), y después idiomas sin
   directorio propio (pt-BR, fr, de; árabe y ruso más adelante y con cuidado).
5. **Fuentes oficiales por país** (registros mercantiles, catastro, boletines oficiales…), empezando por los
   países hispanohablantes: es el hueco más claro en español.
6. **Distribuciones OSINT** (Trace Labs VM, Tsurugi, CSI Linux, Kali) con instalación en VirtualBox: búsqueda
   con poca competencia de calidad.
7. **Guías defensivas** («qué saben de mí en internet», «cómo borrarte de data brokers», «cómo detectar
   stalkerware»): atienden búsquedas de riesgo de forma legal.

---

## 2. Taxonomía

Dos ejes cruzables en los filtros, más filtros extra. Los slugs son fijos y viven en `CLAUDE.md` §5.3.

**Tipo de investigación** (26): personas y usuarios · correos · teléfonos · redes sociales · dominios y DNS ·
IP e infraestructura · imágenes y vídeo · geolocalización · mapas y satélite · empresas y finanzas ·
transporte (aviones, barcos, vehículos) · criptomonedas · filtraciones y brechas (solo autoexposición) ·
archivo web · documentos y metadatos · dark web (informativo) · frameworks y automatización · Wi-Fi y radio ·
código fuente · noticias y desinformación · gobierno y registros públicos · buscadores · navegación y OPSEC ·
inteligencia de amenazas · análisis y visualización · utilidades (traducción, notas, capturas).

Reparto real en el inventario (538 herramientas): las categorías más llenas son buscadores (81), redes
sociales (74), dominios y DNS (73), IP e infraestructura (66), personas y usuarios (59) y registros públicos
(55); las más vacías, Wi-Fi y radio (7), criptomonedas (10) y dark web (11). En plataformas, 430 son web y
casi no hay **distros (1) ni hardware (0)**: hay que investigarlos aparte y son hueco a nuestro favor.

**Plataforma** (11): web (sin instalar) · Windows · macOS · Linux · Android · iOS · extensión de navegador ·
línea de comandos · Docker · distribución OSINT · hardware (SDR, ADS-B, AIS, GPS, Wi-Fi).

**Filtros extra**: precio (gratis/freemium/pago) · código abierto · requiere (cuenta/API/hardware/Tor) ·
nivel (principiante/intermedio/avanzado) · estado (activa/sin mantener/desaparecida) · **ámbito** (global o
país ISO: para las fuentes por país) · **riesgo** (bajo/medio/alto: de qué depende que el uso sea legal).

Cambios respecto al encargo, y por qué:
- `geolocalizacion` separada de `mapas-satelite` (búsquedas distintas: «geolocalizar una foto» vs
  «imágenes de satélite»).
- Nuevas: `wifi-radio`, `codigo-fuente`, `noticias-desinformacion`, `gobierno-registros`, `buscadores`,
  `navegacion-opsec`, `inteligencia-amenazas`, `analisis-visualizacion`, `utilidades` (salen en las listas
  grandes con suficientes herramientas).
- `ambito` en vez de una categoría «directorio regional»: así una fuente oficial de México es
  `gobierno-registros` + `ambito: MX`.

---

## 3. Esquema de la ficha

Detalle completo en `CLAUDE.md` §5. Resumen y decisiones:

- **`herramientas/<slug>.yaml`** (datos que no se traducen): nombre, web, repo, categorías, plataformas,
  precio, licencia, requiere, nivel, estado, última versión, `comprobada` (fecha), `ambito`, `riesgo`,
  instalación por plataforma (comandos + fuente oficial), tutoriales (con idioma y tipo), relacionadas,
  alternativas.
- **`fichas/<idioma>/<slug>.md`** (texto propio): qué es, instalación explicada, ejemplo práctico, requisitos
  y limitaciones, errores frecuentes, criterio para elegir alternativa.
- **Por qué dos piezas**: los datos (versión, enlaces, estado) se actualizan una vez y valen para todos los
  idiomas; añadir un idioma es solo añadir textos. El build valida con Zod que:
  - los slugs de `relacionadas`/`alternativas` existen;
  - cada herramienta publicada tiene `.md` en `es` y `en`;
  - `comprobada` no tiene más de 12 meses (aviso) ni 18 (error);
  - los enlaces no son de dominios prohibidos (lista negra de webs de descargas y acortadores).
- Una herramienta **no apta** (§7) no se crea; queda registrada en `docs/descartes.md` con el motivo, para
  que nadie la vuelva a proponer.

---

## 4. Arquitectura y stack

| Pieza | Elección | Por qué |
|---|---|---|
| Astro **7.x** (7.4.14 es la estable a 2026-12) | SSG puro | Contenido en Markdown con esquema validado, cero JS por defecto, i18n nativo |
| Content collections + Zod 4 | Validación en build | Las fichas de los dos salen iguales o el build falla |
| Pagefind 1.6 | Buscador estático | Sin servidor, un índice por idioma (`lang`), filtros por metadatos |
| CSS propio con variables | Sin Tailwind | La estética pixel es poca CSS y muy concreta; menos dependencias |
| Cloudflare **Workers con static assets** | Hosting | Cloudflare lo presenta como la vía con más funciones para proyectos nuevos (Pages sigue, sin deprecar). Gratis: 20.000 archivos y 25 MiB por archivo; Workers Builds 3.000 min/mes. Permite anuncios (Vercel Hobby no). |
| Workers Builds conectado a GitHub | Despliegue | Despliegue al fusionar en `main` y previsualización por rama |
| Cloudflare Web Analytics | Analítica | Sin cookies → no hace falta banner mientras no haya anuncios |
| GitHub Actions | CI | Build + `astro check` + lychee + Lighthouse CI en cada PR |
| Open Graph | `astro-og-canvas` o satori en build | Imágenes con estilo pixel por ficha e idioma |

Riesgo técnico vigilado: **límite de 20.000 archivos** (fichas × idiomas × fragmentos de Pagefind). Con 500
herramientas y 2 idiomas vamos sobrados; al pasar de ~4 idiomas lo medimos en CI y, si hace falta, se agrupa
el índice o se pasa a plan de pago.

Dominio: **Cloudflare Registrar** (precio de coste; .com ≈ 10-11 USD/año, `sin verificar` hasta verlo en el
panel). Propuesta: `osintbook.com` o, si está cogido, `.org`/`.dev`. **Lo compras tú** en F4.

---

## 5. Mapa del sitio y plantillas

Rutas con el idioma delante y slugs traducidos (`/es/herramientas/` ↔ `/en/tools/`):

| Página | ES | EN | Plantilla |
|---|---|---|---|
| Portada | `/es/` | `/en/` | Buscador + categorías + novedades + guías destacadas |
| Listado con filtros | `/es/herramientas/` | `/en/tools/` | Filtros combinables (tipo × plataforma × extra), sin recarga |
| Ficha | `/es/herramientas/<slug>/` | `/en/tools/<slug>/` | Cabecera con insignias, pestañas por SO, ejemplo, alternativas |
| Categoría | `/es/categorias/<slug>/` | `/en/categories/<slug>/` | Texto propio de introducción + herramientas + guías de esa categoría |
| Plataforma | `/es/plataformas/<slug>/` | `/en/platforms/<slug>/` | Igual, por plataforma (incluye distros y hardware) |
| Fuentes por país | `/es/paises/<iso>/` | `/en/countries/<iso>/` | Fuentes oficiales con enlaces vivos |
| Guía | `/es/guias/<slug>/` | `/en/guides/<slug>/` | Paso a paso largo («cómo verificar una foto») |
| Comparativa (F3) | `/es/comparar/<a>-vs-<b>/` | `/en/compare/…` | Solo si hay contenido propio suficiente |
| Glosario | `/es/glosario/` y `/es/glosario/<termino>/` | `/en/glossary/…` | Definición propia + herramientas y guías relacionadas |
| Ética y metodología | `/es/etica/`, `/es/metodologia/` | `/en/ethics/`, `/en/methodology/` | Sin anuncios |
| Novedades | `/es/novedades/` | `/en/news/` | Altas, bajas y cambios de estado de herramientas |
| Sobre nosotros | `/es/sobre-nosotros/` | `/en/about/` | Quiénes somos y cómo comprobamos (E-E-A-T) |
| Retirada | `/es/retirada/` | `/en/takedown/` | Formulario (issue o correo) para pedir que se quite algo |
| Legal | `/es/legal/{aviso-legal,privacidad,cookies}/` | `/en/legal/…` | Sin anuncios |

Enlazado interno: ficha ↔ categoría ↔ plataforma ↔ guías ↔ glosario ↔ alternativas. Migas de pan en todas.

---

## 6. Diseño

Cuatro maquetas en `docs/maquetas/` (ábrelas en el navegador; el botón ◐ cambia claro/oscuro):

- **D · Monocromo, «señal perdida»** (**elegida** el 2026-12-03): negro puro y blanco/grises,
  lluvia de caracteres (katakana + dígitos) en gris detrás, líneas de barrido de monitor viejo, títulos en
  **Doto** (tipografía de matriz de puntos) y texto en **Share Tech Mono**; un leve *glitch* en el titular y
  cursor parpadeante. El modo claro es el «negativo» (papel blanco, tinta negra, lluvia muy tenue).
  Cuidados para que no penalice: la lluvia es un `<canvas>` ligero que **solo va en la portada** en
  producción, se para con la pestaña oculta y con `prefers-reduced-motion` queda estática; el texto lleva
  fondo para leerse bien; contraste AA comprobado en CI. Ojo con AdSense: es estética oscura, pero los textos
  y el enfoque siguen siendo de manual educativo, no de «hackeo».
- **A · Terminal de fósforo**: verde/ámbar, Press Start 2P + JetBrains Mono.
- **B · Cuaderno cuadriculado**: papel con cuadrícula, tinta azul, Silkscreen + IBM Plex.
- **C · Consola de 8 bits**: colores vivos y sombras duras, Pixelify Sans + Inter.

Comunes a todas: iconos pixel 8×8 por categoría, bordes de 1-3 px, tipografía pixel solo en títulos,
fuentes OFL autoalojadas, móvil primero, objetivo Lighthouse ≥ 95.

---

## 7. Ética y límites

- Exclusiones de `CLAUDE.md` §2. La investigación ya ha marcado casos concretos: bots de «пробив» de
  Telegram, Myrotvorets, xcpfuzz (enumeración de CPF), buscadores de personas (Pipl, Spokeo, Whitepages,
  PeekYou, FastPeopleSearch, ThatsThem…), Rutify, Insecam, datos filtrados
  (DeHashed y similares), reconocimiento facial de personas (PimEyes). Casos a **revisar** uno a uno:
  OSINT Industries, Epieos, GHunt, h8mail, ENScan_GO, InformNapalm, ffff.
- Campo `riesgo` en cada ficha: dato interno para decidir si una herramienta entra; no se muestra aviso.
- Aviso de responsabilidad único en el pie de todas las páginas y en el aviso legal (decisión de Álvaro,
  2026-12-05): las fichas y guías no llevan apartado de ética.
- Página de ética y metodología, página de retirada y respuesta en ≤ 7 días.
- Búsquedas de riesgo («buscar dónde vive alguien», «espiar WhatsApp»): no se atienden; se responde con
  guías defensivas.
- Contexto legal (España): art. 197 y ss. del Código Penal (descubrimiento y revelación de secretos; el
  197 ter castiga facilitar programas concebidos principalmente para esos delitos), RGPD/LOPDGDD. No es
  asesoramiento jurídico: antes de F5 conviene una revisión por alguien con formación jurídica (p. ej. un
  profesor o un servicio de orientación gratuito).

---

## 8. Idiomas, SEO y anuncios

### Idiomas
- Lanzamiento: **es** y **en**. Textos de interfaz en `src/i18n/<idioma>.json`; slugs de ruta traducidos.
- Siguientes (F6), por hueco detectado y tamaño de mercado: **pt-BR**, **fr**, **de**. Después, quizá **it**.
  Ruso y árabe solo si hay alguien que revise el contenido nativo (riesgo alto de enlazar doxing sin darse
  cuenta).
- Una página no se publica en un idioma hasta estar entera en ese idioma (sin mezclas).

### SEO
- Patrones de long tail prioritarios: «cómo instalar <herramienta> en <sistema>», distros OSINT en
  VirtualBox, «cómo <tarea>» (geolocalizar una foto, ver metadatos, consultar WHOIS), alternativas.
- No competir al principio por «qué es OSINT» ni «best OSINT tools».
- Datos estructurados: **BreadcrumbList** sí; **TechArticle/Article** con autor y fecha en guías;
  **SoftwareApplication** como metadato (sin valoración no da resultado enriquecido y no vamos a inventarla).
  **HowTo y FAQ no**: Google los retiró (HowTo en 2023; FAQ dejó de mostrarse el 7-may-2026).
- `hreflang` con `<link rel="alternate">` en el `<head>` de cada página (no por sitemap: con slugs traducidos
  el sitemap no sabe emparejar las páginas), recíproco y con `x-default` → `/en/`. Sitemap por idioma. URLs limpias.
- E-E-A-T: autores reales en «Sobre nosotros», «probado en <SO> con la versión <X> el <fecha>» en cada
  ficha, y revisión humana de todo lo que redacte Claude (las políticas de Google castigan el contenido a
  escala sin revisión: es la razón por la que no generamos cientos de fichas de golpe).

### Anuncios
- `<AdSlot>` con huecos fijos y un interruptor en `config/anuncios.ts`, apagado hasta F4.
- **Titular de AdSense**: hay que tener **18 años**; si no, la cuenta es de un padre/madre/tutor (cobra él).
  Lo mismo para el aviso legal (LSSI): mejor un titular mayor de edad con NIF.
- **Dominio propio** obligatorio; no valen subdominios ni `*.workers.dev`/`*.pages.dev`.
- **CMP**: la de Google («Privacidad y mensajes» de AdSense) está certificada para TCF 2.3 (obligatorio en
  EEE/UK/Suiza desde 2026-03-01). Es la propuesta: sin script de terceros. (Que sea gratis: comprobarlo en el
  panel.) Mientras no haya anuncios: sin cookies y sin banner.
- **Políticas**: AdSense prohíbe contenido que facilite hacking/cracking, acceso no autorizado y
  stalkerware. Encajamos si: (1) nada de «cómo entrar en…», (2) exclusiones de §7, (3) cada ficha centrada en
  verificación, investigación legítima y autoprotección, (4) diseño y textos que no vendan «hackeo».
- **Cuándo pedirlo** (criterio propio, Google no da cifra): con **≥ 60 fichas completas en es y en**,
  **≥ 12 guías largas**, glosario de **≥ 40 términos**, ética, sobre nosotros y legales publicados, y el
  dominio indexado al menos **4-6 semanas**. Antes de eso, el rechazo por «contenido de poco valor» es lo
  más probable (ya te pasó).
- EthicalAds (exige ~50.000 páginas vistas/mes) y Carbon (~10.000 y exclusividad): más adelante, no al
  lanzamiento. `<AdSlot>` se diseña para los tres.
- `ads.txt` en `public/` cuando haya ID de editor.

---

## 9. Cómo trabajamos los dos

- **Repo público** (`ryt0n18/osintbook`): en GitHub Free, la protección de ramas y los rulesets **solo
  funcionan en repos públicos** (en privados hace falta Pro/Team), y Actions es ilimitado en públicos (≈2.000
  min/mes en privados). Contrapartida: cualquiera puede copiar el contenido; la licencia CC BY-SA obliga a
  citar y a compartir igual, y Google suele dar prioridad al original publicado antes. Además, ser CC BY-SA
  nos permite **reutilizar datos de awesome-osint** (misma licencia) citándolo.
- **Licencias**: código MIT (`LICENSE`), contenido CC BY-SA 4.0 (`LICENSE-CONTENIDO`).
- Jose como colaborador con escritura (lo invitas tú cuando apruebes).
- `main` protegida: PR obligatorio, CI en verde, sin force-push. **Sin revisión obligatoria** (decisión del
  2026-12-03): cada uno fusiona lo suyo; la revisión es opcional.
- Ramas `alvaro/…` y `jose/…`; squash al fusionar.
- **Issues + GitHub Projects** (tablero con columnas Pendiente / En curso / En revisión / Hecho). Una
  etiqueta por categoría (`cat:dominios-dns`…), una por fase (`F2`…) y `ficha`, `guia`, `infra`, `etica`.
- Plantillas: issue de ficha, issue de guía, issue de retirada, PR con checklist (esquema, fuentes,
  ética, `npm run build`).
- `CONTRIBUTING.md`, `CLAUDE.md` (normas comunes), `.claude/commands/ficha.md` (`/ficha <herramienta>`),
  `docs/PROMPT-JOSE.md`.
- **CI** (GitHub Actions en cada PR): `npm ci` → `astro check` → `astro build` (valida Zod) → Pagefind →
  lychee (enlaces) → Lighthouse CI sobre 5 páginas tipo (umbral 95).
- **Despliegue**: Workers Builds al fusionar en `main`; previsualización automática por PR.

---

## 10. Fases

| Fase | Contenido | Terminado cuando |
|---|---|---|
| **F0** Investigación y plan | Este documento | Aprobado por Álvaro (y leído por Jose) |
| **F1** Esqueleto y diseño | Repo, licencias, CI, Astro, i18n es/en, esquemas Zod, diseño elegido con modo claro/oscuro, componentes base (`AdSlot` apagado, insignias, pestañas de SO, iconos), Pagefind, 3 fichas de prueba, despliegue en `*.workers.dev` | CI verde; Lighthouse ≥ 95 en móvil en portada, listado y ficha; un PR de cada uno fusionado |
| **F2** Primeras 50 fichas | 50 herramientas de las más citadas en `herramientas.csv` (apto = si), repartidas por categorías; todas en es y en, probadas | 50 fichas validadas, enlaces OK, cada una revisada por el otro |
| **F3** Guías y SEO | 12 guías largas, glosario (40 términos), páginas de categoría y plataforma con texto propio, fuentes por país (España y México primero), sitemap, hreflang, datos estructurados, OG | Search Console sin errores de hreflang ni datos estructurados (cuando haya dominio); 60+ fichas |
| **F4** Legal y anuncios (apagados) | Dominio propio, aviso legal, privacidad, cookies, ética, retirada, sobre nosotros, CMP preparada, `ads.txt` | Revisión legal básica hecha; todo publicado en el dominio; anuncios aún apagados |
| **F5** Lanzamiento | Difusión (Reddit, comunidades, LinkedIn, institutos), novedades, pedir AdSense al cumplir §8 | Criterios de §8 cumplidos y solicitud enviada |
| **F6** Más idiomas | pt-BR, fr, de (en ese orden) | Cada idioma con todas las fichas y guías traducidas y revisadas |

Mantenimiento continuo (desde F2): un trabajo semanal de CI que revisa enlaces y `pushed_at` de los repos y
abre un issue con las herramientas que cambian de estado.

---

## 11. Reparto inicial

Equilibrado para no pisarnos (se ajusta en el tablero):

- **Álvaro**: F1 entero de infraestructura (repo, CI, Astro, i18n, esquemas, despliegue) y el comando
  `/ficha`. Fichas de: dominios y DNS, IP e infraestructura, imágenes y vídeo, geolocalización, mapas y
  satélite, documentos y metadatos, archivo web, Wi-Fi y radio, navegación y OPSEC, distros.
- **Jose**: en F1, diseño (CSS, componentes visuales, iconos pixel) y textos de interfaz. Fichas de: personas
  y usuarios, redes sociales, correos, teléfonos, empresas y finanzas, gobierno y registros (fuentes por
  país), transporte, criptomonedas, filtraciones (autoexposición), frameworks y automatización.
- Guías (F3): cada uno las de sus categorías. Glosario: a medias. Ética y legales: Álvaro redacta, Jose
  revisa.

---

## 12. Riesgos y cómo los evitamos

| Riesgo | Medida |
|---|---|
| AdSense rechaza por poco contenido | Umbral de §8; nada de fichas plantilla vacías; contenido probado y original |
| AdSense rechaza por «hacking» | Exclusiones de §7, enfoque verificación/defensa, sin «cómo entrar en…» |
| Titular menor de edad | AdSense y aviso legal a nombre de un adulto |
| Problemas legales (197 CP, RGPD) | Sin datos reales, sin binarios ni bases filtradas, aviso de responsabilidad global, retirada en ≤ 7 días, revisión jurídica antes de F5 |
| Enlaces rotos o herramientas muertas | lychee en cada PR + revisión semanal automática + fecha `comprobada` visible |
| Copiar textos sin querer | Norma de redacción propia; revisión opcional del otro; reutilizar solo datos con licencia compatible (MIT, CC0, CC BY-SA) |
| Contenido a escala de baja calidad (spam de Google) | Ritmo humano: cada ficha probada por quien la hace y leída por una persona antes de fusionar |
| Pisarnos el trabajo | Categorías asignadas, issues y ramas por persona, PR obligatorio |
| Divergencia entre los dos Claudes | `CLAUDE.md` único, `/ficha`, esquema Zod que rompe el build |
| Límite de 20.000 archivos de Cloudflare | Medirlo en CI al añadir idiomas |
| Suplantación por repos falsos con malware (aviso de Sekurak) | Solo repos originales, comprobando autor y estrellas; nunca alojar binarios |

---

## 13. Lo siguiente (cuando apruebes)

1. Eliges maqueta y confirmas las decisiones de §0.
2. Creo el repo público, subo `CLAUDE.md`, plan e investigación, licencias, plantillas y CI vacía.
3. Invitas a Jose; él pega `docs/PROMPT-JOSE.md` en su Claude.
4. Empezamos F1.
