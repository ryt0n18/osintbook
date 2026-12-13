# Investigación de la fase 0 (2026-12-03)

Hecha con 10 subagentes en paralelo. Método y reglas: [`METODO.md`](METODO.md). Todo dato lleva fuente o
la marca `sin verificar`.

## Archivos

| Archivo | Qué cubre |
|---|---|
| [`en-global.md`](en-global.md) | Inglés: OSINT Framework, Bellingcat, IntelTechniques, awesome-osint, start.me, comunidades… (19 webs) |
| [`listas-de-referencia.md`](listas-de-referencia.md) | Las 5 grandes listas: tamaño, licencia, solapamiento y enlaces muertos |
| [`es-latam.md`](es-latam.md) | Español (España y Latinoamérica) + ~100 sugerencias de búsqueda reales |
| [`pt.md`](pt.md) · [`fr.md`](fr.md) · [`it.md`](it.md) | Portugués, francés, italiano |
| [`de-centro-norte-europa.md`](de-centro-norte-europa.md) | Alemán, neerlandés, polaco, nórdicos |
| [`ru.md`](ru.md) · [`uk.md`](uk.md) | Ruso y ucraniano (incluye el fenómeno «пробив», excluido) |
| [`zh.md`](zh.md) · [`ja-ko.md`](ja-ko.md) | Chino, japonés, coreano |
| [`ar-tr-fa.md`](ar-tr-fa.md) · [`asia-sur-africa.md`](asia-sur-africa.md) | Árabe, turco, persa; India, Sudeste asiático, África |
| [`seo-palabras-clave.md`](seo-palabras-clave.md) | Búsquedas en EN/ES (+ resumen PT/FR/DE/IT/RU), competencia, long tail, SEO técnico |
| [`verificaciones-tecnicas.md`](verificaciones-tecnicas.md) | AdSense, CMP, anuncios alternativos, legal España/UE, Cloudflare, GitHub, stack |
| [`herramientas.csv`](herramientas.csv) | **Inventario fusionado y sin duplicados** |
| [`colecciones.csv`](colecciones.csv) | Reserva para las próximas semanas: 2424 herramientas de [awesome-osint](https://github.com/jivoi/awesome-osint), [cipher387](https://github.com/cipher387/osint_stuff_tool_collection) y el [toolkit de Bellingcat](https://github.com/bellingcat/toolkit) que no están fichadas, ni en la criba ni en el inventario (cruce por dominio o repo y por nombre, 2026-12-13). Revisión automática del 2026-12-14 (columna `revision`): 1871 vivas, 168 que bloquean robots, 111 con el repo parado más de 2 años, 31 archivadas y 243 caídas; `aviso` marca 36 por nombre para mirar su ética a mano. Aún hay que comprobar que son aptas al ficharlas. Primero las vivas que salen en varias colecciones (`n_fuentes`) |

## `herramientas.csv` en cifras

- **538 herramientas únicas** (de 621 filas de los 8 fragmentos; ~6.460 entradas brutas en las listas grandes,
  ~4.476 distintas, de las que se seleccionaron las más citadas y las relevantes por región).
- **437 verificadas** (web o repo abierto en esta investigación); 101 solo vistas en listas.
- Ética: **464 aptas**, **54 a revisar**, **20 excluidas** (buscadores de personas y *data brokers*, reconocimiento
  facial de personas, bases filtradas, bots de «пробив», Myrotvorets, Insecam…).
- Plataformas: web 430 · CLI 109 · Linux 96 · macOS 86 · Windows 72 · Docker 39 · Android 30 · iOS 26 ·
  extensión 15 · distro 1 · hardware 0 → **distros y hardware (SDR, ADS-B, AIS) están casi vacíos en las
  listas: hay que investigarlos aparte** (y es un hueco a nuestro favor).
- Las categorías más pobladas: buscadores, redes sociales, dominios y DNS, IP e infraestructura, personas y
  usuarios, registros públicos, mapas y satélite.

Cabecera: `nombre, url_oficial, repo, categorias, plataformas, precio, open_source, requiere_cuenta_api,
estado, idioma_origen, apto, motivo_no_apto, aparece_en, verificado, notas` (multivalor separado por `|`).
En `notas` van, cuando se pudo ver, la fecha del último push, si el repo está archivado, licencia y estrellas.

**Ojo:** el CSV es materia prima para priorizar, **no contenido publicable**. Las descripciones de las fichas
se redactan desde cero; `precio`, `requiere_cuenta_api` y `open_source` de muchas webs vienen de metadatos de
OSINT Framework o de conocimiento previo y hay que comprobarlos al hacer cada ficha.

## Pendiente

Tráfico de casi todas las webs (solo hay dato fiable de OSINT Framework), volúmenes de búsqueda reales (Google
Trends bloqueado), SERP regionales (el buscador era de EE. UU.), comunidades de Telegram/Discord/YouTube por
idioma, y webs que bloquearon el acceso automático (GIJN, start.me, Newtral, FreeBuf…). Detalle al final de
cada informe.
