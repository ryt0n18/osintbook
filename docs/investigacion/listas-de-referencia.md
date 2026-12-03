# Listas de referencia de herramientas OSINT — inventario y licencias
Fecha de la investigación: 2026-12-03 · Investigado por: subagente listas-grandes

## Resumen

- Analicé cinco listas públicas leyendo sus archivos crudos en GitHub (no las páginas renderizadas): awesome-osint, OSINT Framework (`arf.json`), Bellingcat Online Investigation Toolkit (`gitbook/tools/*/`), la colección de Cyber Detective y Awesome OSINT For Everything.
- Sumadas dan unas 6.460 entradas con enlace. Tras normalizar por dominio o repo salen unas 4.476 herramientas distintas; 801 aparecen en 2 o más listas, 237 en 3 o más y solo 19 en las cinco.
- De ahí salen las 435 filas de `herramientas.csv (fusionado)`: todas las que están en 3 o más listas (menos webs que no son herramientas), las de 2 listas que son repos de GitHub o muy conocidas, y las famosas que el brief pedía. 15 filas van como `apto=no` y 29 como `revisar`.
- **Licencias, lo importante**: solo awesome-osint (CC BY-SA 4.0) y OSINT Framework (MIT) tienen una licencia que permite reutilizar el contenido con claridad. Bellingcat no declara ninguna (todos los derechos reservados por defecto). Cyber Detective y Awesome OSINT For Everything son GPL-3.0, pensada para software y poco clara para datos. Ninguna es no comercial, así que ninguna nos impide poner anuncios.
- **Recomendación**: de todas ellas tomar solo hechos (nombre, URL, categoría) y redactar nosotros las descripciones. Los nombres y enlaces sueltos no son una obra protegida; los textos sí.
- **Vivas**: las cinco recibieron commits en las últimas semanas (el más antiguo, OSINT Framework, el 2026-10-23).
- **Muertas**: con una muestra de 120 URLs por lista, el enlace roto va del 1 % (awesome-osint, Bellingcat) al 16 % (OSINT Framework). Detalle abajo.

## Tabla comparativa

| Lista | Entradas con enlace | Entradas únicas por URL | Licencia | Último commit | Archivado |
|---|---|---|---|---|---|
| awesome-osint (jivoi) | 1.316 | 1.284 | CC BY-SA 4.0 | 2026-11-29 | no |
| OSINT Framework (lockfale) | 1.171 | 1.111 | MIT | 2026-10-23 | no |
| Bellingcat Toolkit | 335 (de 337 carpetas) | 276 | sin licencia declarada | 2026-11-21 | no |
| Cyber Detective (cipher387) | 1.946 | 1.906 | GPL-3.0 | 2026-12-01 | no |
| Awesome OSINT For Everything (Astrosp) | 1.692 | 1.644 | GPL-3.0 | 2026-11-30 | no |

Los recuentos son míos, con un analizador propio (`/tmp/claude-1000/s/698286378307/scratchpad/parse.py`). Las listas en Markdown se miden por líneas con enlace, así que pueden quedarse cortas si alguna entrada usa otro formato. Fechas de commit sacadas con `gh api repos/<repo>/commits` el 2026-12-03.

## Ficha de cada lista

### awesome-osint (jivoi)
- URL: https://github.com/jivoi/awesome-osint (fuente cruda: https://raw.githubusercontent.com/jivoi/awesome-osint/master/README.md)
- Qué es: la lista «awesome» clásica de OSINT. 31.573 estrellas (GitHub API, 2026-12-03).
- Entradas: 1.316 con enlace. Muchas son enlaces a otras listas awesome y a guías, no solo herramientas.
- Organización: un solo README con unas 59 secciones temáticas (buscadores, redes por plataforma, usuarios, correo, teléfono, empresas, dominios/IP, archivo web, imágenes, mapas, transporte, criptomonedas, dark web…). Formato `- [Nombre](url) - descripción`.
- Licencia exacta: Creative Commons Attribution-ShareAlike 4.0 International. Lo dice el README y el texto completo está en `LICENSE.txt` (GitHub la muestra como «Other / NOASSERTION» porque no la reconoce como plantilla de software). Fuente: https://github.com/jivoi/awesome-osint/blob/master/LICENSE.txt
- Qué implica: se puede copiar y adaptar, incluso con fines comerciales y con anuncios, **si** damos atribución y publicamos lo derivado bajo CC BY-SA 4.0 (la cláusula SA es la que molesta: nuestro dataset derivado heredaría esa licencia). No es NC, así que no nos veta los anuncios.
- Vivo: último commit 2026-11-29; no archivado. Es la que mejor mantiene sus enlaces (muestra: ~1 % rotos).

### OSINT Framework (lockfale)
- URL: https://github.com/lockfale/OSINT-Framework (web: https://osintframework.com; datos crudos: `public/arf.json` en la rama master). 12.562 estrellas.
- Qué es: el árbol interactivo de herramientas más conocido. El repo está bajo la cuenta lockfale.
- Entradas: 1.171 nodos con URL, en 33 carpetas de primer nivel (Username, Email, Domain Name, Images, Social Networks, etc.).
- Organización: árbol JSON `folder`/`url`. En 1.072 nodos hay metadatos útiles que otras listas no tienen: `description`, `status` (live/degraded/down/defunct), `pricing`, `registration`, `api`, `localInstall`, `opsec`, `deprecated`. Los otros 99 son solo nombre y URL.
- Licencia exacta: MIT (archivo `LICENSE`, detectada por la API de GitHub). Fuente: https://github.com/lockfale/OSINT-Framework/blob/master/LICENSE
- Qué implica: la más permisiva. Se pueden reutilizar los datos, incluidos los metadatos de estado y precio, manteniendo el aviso de copyright y la licencia en una nota de atribución. Cuidado: la licencia cubre lo que escribieron los autores del repo; si las descripciones se copiaron de las webs de cada herramienta, eso no lo podemos garantizar.
- Vivo: último commit 2026-10-23, el más antiguo de los cinco pero reciente. Según su propio campo `status`: 985 live, 44 degraded, 42 down, 1 defunct (sobre 1.072 con estado); 68 marcados `deprecated`.

### Bellingcat Online Investigation Toolkit
- URL: https://bellingcat.gitbook.io/toolkit (repo: https://github.com/bellingcat/toolkit; rama `main`). 717 estrellas.
- Qué es: el catálogo curado de Bellingcat, ahora con una ficha larga por herramienta (coste, dificultad, requisitos, limitaciones, ética, cookies/trackers). El repo se sincroniza con GitBook.
- Entradas: 337 carpetas `gitbook/tools/<slug>/` con `tool.json`; saqué 335 títulos con URL. La página pública `more/all-tools` lista unas 204 (cifra aproximada, sin verificar; la diferencia parecen fichas no publicadas).
- Organización: 51 categorías en `categories.md` de cada ficha, agrupadas en Imagen/Vídeo, Mapas y Satélites, Redes Sociales, y «Otras» (Archivo, Empresas y Finanzas, Conflicto, Geolocalización, Personas, Transporte, Web…), más etiquetas de región.
- Licencia: **el repo no tiene LICENSE** (la API de GitHub devuelve 404 en `/license`) y en el README ni en la página principal de GitBook encontré aviso de copyright o Creative Commons. Sin licencia declarada rige el copyright por defecto: no podemos copiar sus textos. Sin verificar si Bellingcat publica los términos en otra parte.
- Qué implica: usarla solo como **índice de ideas y de hechos** (qué herramienta existe y a qué URL va) y escribir nosotros todo. Si queremos citar o traducir sus fichas, pedir permiso por escrito. Los enlaces y nombres sueltos no son contenido protegido.
- Vivo: último commit 2026-11-21 y fichas con fecha `updated` de 2026 (ejemplo: ADS-B Exchange, 2026-09-18). Es la más cuidada en calidad (financiada por la UE, proyecto BENEDMO según el README).

### Cyber Detective — OSINT tools collection (cipher387)
- URL: https://github.com/cipher387/osint_stuff_tool_collection (autor en X: @cyb_detective). 9.338 estrellas. El repo ha crecido a un README de 369 KB.
- Entradas: 1.946 enlaces en tablas `| Link | Description |`. Unas 156 llevan icono de tipo: 🌐 sitio (100), `>_` línea de comandos (26), 🔧 herramienta (8), 🧩 extensión, y **🪦 lápida (20)** para servicios que él mismo marca como muertos.
- Organización: 13 grandes bloques (Mapas/Geolocalización/Transporte, Redes sociales, Dominio/IP, Imágenes, Criptomonedas, Mensajería, Código, Buscadores, IoT, Archivos, Contraseñas, Correos, Nicks) con muchos subapartados.
- Licencia: GPL-3.0 (`LICENSE` del repo, API de GitHub: `GPL-3.0`). Fuente: https://github.com/cipher387/osint_stuff_tool_collection/blob/main/LICENSE
- Qué implica: GPL-3.0 es una licencia de software con copyleft fuerte; aplicada a datos es ambigua. Si copiamos su contenido literal, hay que suponer que lo derivado también ha de ser GPL-3.0, y nos obligaría a entregar el dataset bajo esa licencia. Mejor no copiar descripciones y tomar solo nombre y URL.
- Vivo: último commit 2026-12-01, el más reciente. Atención: lo mezcla con promoción de proyectos propios y de patrocinadores en el README.

### Awesome OSINT For Everything (Astrosp)
- URL: https://github.com/Astrosp/Awesome-OSINT-List (el repo se llamaba Awesome-OSINT-For-Everything; el título del README sigue así; fuente cruda `README.md` de la rama `main`). 4.744 estrellas.
- Entradas: 1.692 con enlace, 84 secciones. Una sola página de 256 KB. Incluye muchos generadores de identidades falsas y utilidades sueltas que no son OSINT (por eso hubo que filtrar).
- Organización: tabla de contenidos y secciones por tipo de dato (personas, imágenes, dominios, pentest, bug bounty, dark web…), líneas `- [Nombre](url) - descripción`.
- Licencia: GPL-3.0 (`LICENSE`, API de GitHub). Mismas implicaciones que Cyber Detective. Fuente: https://github.com/Astrosp/Awesome-OSINT-List/blob/main/LICENSE
- Aviso: patrocinios (banner de WebVetted) dentro del README, enlaces con `utm_`. Tratarla como menos neutral.
- Vivo: último commit 2026-11-30; no archivada.

## Otras listas awesome que existen (no analizadas a fondo)

Salen de `gh search repos "awesome osint"` el 2026-12-03 (estrellas y fechas de la API):

- tracelabs/awesome-osint, 450 estrellas, MPL-2.0, push 2026-08-23. Lista de Trace Labs (OSINT por la búsqueda de personas desaparecidas). Sin analizar.
- soxoj/awesome-osint-mcp-servers, 562 estrellas, MIT, push 2026-12-02. Servidores MCP para OSINT. Candidata a una sección propia.
- rawfilejson/awesome-osint-arsenal, 4.395 estrellas, MIT, push 2026-08-29. No verifiqué su contenido ni si es un volcado de otras listas.
- aaarghhh/awesome_osint_blockchain_analysis, 374 estrellas, CC0-1.0, push 2026-11-02. Útil para criptomonedas y con la licencia más libre de las que vi.
- ubikron/awesome-osint-chrome-extensions, 260 estrellas, sin licencia, push 2026-05-05.
- Muchos forks y espejos de jivoi (r3p3r/jivoi-awesome-osint, 186 estrellas, push 2024-08-13): no sirven como fuente.

Fuente: https://api.github.com/search/repositories?q=awesome+osint (vía `gh search repos`).

## Cuántas entradas están muertas (muestra)

Método: 120 URLs al azar de cada lista (semilla fija 42; una lista salió con 119 por una URL repetida), una petición GET por URL con un agente de navegador estándar y 15 s de espera, desde esta máquina el 2026-12-03. Cuento como **rota** lo que no resuelve DNS, falla la conexión/SSL/tiempo de espera o devuelve 404/410. **Bloqueada** son respuestas 401/403/405/406/429/503, que suelen ser antibots de webs que sí existen, así que no las cuento como muertas. Un fallo de conexión puede ser pasajero, por eso doy un rango.

| Lista | Muestra | OK | Bloqueada | Sin DNS | 404/410 | Error conexión/SSL/timeout | Rota (aprox.) |
|---|---|---|---|---|---|---|---|
| awesome-osint | 119 | 107 | 9 | 0 | 0 | 1 | 1 % |
| OSINT Framework | 120 | 94 | 7 | 5 | 5 | 9 | 8 %–16 % |
| Bellingcat Toolkit | 115 | 98 | 15 | 1 | 0 | 0 | 1 % |
| Cyber Detective | 120 | 98 | 6 | 4 | 11 | 1 | 13 % |
| Awesome OSINT For Everything | 120 | 108 | 9 | 2 | 1 | 0 | 3 % |

(En awesome-osint y Bellingcat, otras 2 respuestas quedaron como «otro HTTP»: 402, 501 y 400, que no son prueba de muerte.)

Lectura:
- Cyber Detective tiene mucho enlace roto en la práctica, pero él mismo marca 20 entradas con lápida; el resto de rotas aún no están señaladas.
- OSINT Framework tiene su propio campo `status`: 42 down + 1 defunct (4 %). Mi muestra encuentra más muertas que la propia lista, o sea que el campo se queda atrás.
- awesome-osint y Bellingcat, que se podan con más cuidado, tienen casi todo en pie.
- Entre las bloqueadas hay servicios grandes y vivos (por ejemplo SEC EDGAR, SecurityTrails, Robtex): para decir «existe» hace falta abrirlas a mano en un navegador.

## Cómo salió el CSV (`herramientas.csv (fusionado)`)

- 435 herramientas, todas con las categorías del brief. Reparto de las más usadas: redes sociales 64, dominios/DNS 64, buscadores 62, IP/infraestructura 58, personas/usuarios 48, mapas/satélite 44, imágenes/vídeo 38, correos 37.
- Categorías nuevas que tuve que inventar (anotadas en `notas`): `inteligencia-amenazas` (33 filas: VirusTotal, URLhaus, AlienVault OTX…), `analisis-visualizacion` (4: Gephi, Obsidian, CyberChef, TimelineJS) y `traduccion-idiomas` (3: DeepL, Google Translate, 2lingual).
- Presencia: 19 en las 5 listas, 50 en 4, 136 en 3, 205 en 2, 25 en 1 (famosas añadidas a mano, como Recon-ng, Sherlock o las de ProjectDiscovery).
- Verificación: `verificado=si` en 387 filas (la web respondió 200/3xx, o el repo existe en la API de GitHub). 48 quedan en `no`: bloqueadas por antibots (HTTP 403/429), caídas o sin respuesta desde aquí. 184 de las verificadas aparecen en 3 o más listas.
- Repos: 107 filas con repo (80 sacadas directamente de la lista + 27 que añadí yo a mano para herramientas web con repo propio, como ExifTool, CyberChef o QGIS). En `notas` va el último push, si está archivado, la licencia que detecta GitHub y las estrellas. 5 están archivadas: OWASP Maryam, YouTube Geo Search Tool, pagodo, yagooglesearch y WhatsMyName (repo WebBreacher/WhatsMyName; sin verificar que siga la web `whatsmyname.app`, que no me respondió).
- Dos repos ya no existen (404): Velocity e Infoga, marcados `desaparecida`.
- `estado=sin mantener` para repos archivados o sin push desde antes de 2024-12-03 (28 filas). `precio`, `requiere_cuenta_api` y `open_source` de las webs salen de mi conocimiento y de los metadatos de OSINT Framework, no de abrir cada término de servicio: tratar como **sin verificar** a nivel fino (cuota gratuita, planes). `open_source` de los repos sale de la licencia de GitHub.
- Ética: `apto=no` (15) para brokers de personas (Spokeo, Pipl, Whitepages, PeekYou, ThatsThem, USPhoneBook, Spy Dialer, FastPeopleSearch, TraceFind), reconocimiento facial abierto (PimEyes, Search4faces, FaceSeek), venta de datos de brechas (DeHashed), cámaras IP expuestas sin permiso (Insecam) y un buscador de copias pirata (Anna's Archive). `revisar` (29): FaceCheck.ID, Intelligence X, h8mail, buscadores de datos filtrados, identificadores de llamadas (Truecaller, GetContact, Sync.ME), scrapers como Osintgram.
- Quedaron fuera de la selección los generadores de identidades falsas de Awesome OSINT For Everything y los servicios de people search o de datos filtrados que no aparecían en varias listas.

## Pendiente / sin verificar

- Las 48 filas con `verificado=no`: no abrí a mano las que devolvieron 403/429 (por ejemplo TGStat, Epieos, SecurityTrails). Probé una segunda pasada con otras cabeceras, pero no la ejecuté: era sortear antibots y no me pareció apropiado. Se pueden abrir a mano en el navegador.
- Datos de precio y de cuenta/API por herramienta (sin verificar salvo lo indicado).
- Contenido de awesome-osint-arsenal, tracelabs/awesome-osint y las listas de blockchain, extensiones y MCP: solo vi su ficha de GitHub.
- Términos de uso de Bellingcat (sin licencia visible en el repo ni en la página principal de GitBook).
- Si las descripciones de OSINT Framework son originales o copiadas de cada web (afecta a lo que cubre la MIT).
- El nº exacto de fichas publicadas de Bellingcat (204 aproximadas en `more/all-tools` frente a 337 carpetas en el repo).
- La tabla de dominios por lista es del 2026-12-03 y los enlaces pueden cambiar; repetir la muestra antes de publicar.
