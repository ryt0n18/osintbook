# Inglés (global) — ecosistema OSINT
Fecha de la investigación: 2026-12-03 · Investigado por: subagente en-global

## Resumen

- El ecosistema anglófono gira en torno a unos pocos directorios gigantes: OSINT Framework (1.1 M visitas/mes), awesome-osint (31.6k estrellas) y el toolkit de Bellingcat. Todos son listas de enlaces; ninguno ofrece fichas con instalación por plataforma ni tutoriales por herramienta.
- Referencias de formación: Bellingcat (guías), IntelTechniques/Bazzell (libro + panel de buscadores), SANS (curso de pago), OSINT Combine, Trace Labs (CTF de personas desaparecidas, comunidad en Discord).
- Bajas: The OSINT Curious Project cerró (último post 2023-02-27). El contenido sigue online.
- Licencias: casi nada es reutilizable con libertad. MIT (OSINT Framework), CC BY-SA 4.0 (awesome-osint), GPL-3.0 (Cyber Detective), MPL-2.0 (Malfrat's) son los únicos casos claros. Bellingcat, GIJN, IntelTechniques e i-intelligence: sin licencia abierta comprobada.
- Cifras de tráfico: Similarweb (páginas públicas, octubre de 2026). Para Reddit, YouTube, Discord y Telegram casi no hay dato fiable; Similarweb solo da estimaciones.
- Se escribieron 86 fichas de herramientas en el CSV (verificadas con la API de GitHub o abriendo la web las marcadas `si`).

## Webs, directorios y comunidades

### OSINT Framework
- URL: https://osintframework.com · repo https://github.com/lockfale/osint-framework
- Idioma / país: en, EE. UU.
- Tipo: directorio
- Tráfico estimado: ~1.1 M visitas/mes, rank global #60,934 (antes #45,892 hace 3 meses) (Similarweb, oct 2026, https://www.similarweb.com/website/osintframework.com/)
- Qué ofrece: árbol de enlaces. El `arf.json` del repo contiene 1170 entradas de tipo URL en 33 categorías (Username, Email, Domain, Social, Dark Web, AI Tools, Training…) (comprobado descargando https://raw.githubusercontent.com/lockfale/osint-framework/master/public/arf.json).
- Cómo lo organiza: árbol interactivo con marcas (T) local, (D) dork, (R) registro, (M) edición manual de URL; el JSON añade estado, precio y nivel de opsec.
- Qué hace bien: es el punto de entrada más conocido; contribuciones por PR; metadatos estructurados.
- Qué le falta: sin descripciones, ejemplos ni instalación; muchos enlaces muertos o de pago (el propio README lo admite).
- Estado: viva (último push 2026-10-31; 12.5k estrellas, GitHub API).
- Licencia y reutilización: MIT. Datos y enlaces reutilizables con atribución.
- Fuentes: https://github.com/lockfale/osint-framework · https://api.github.com/repos/lockfale/osint-framework

### awesome-osint (jivoi)
- URL: https://github.com/jivoi/awesome-osint
- Idioma / país: en
- Tipo: directorio
- Tráfico estimado: 31,573 estrellas, 4.4k forks (GitHub API, 2026-12-03)
- Qué ofrece: lista enorme (unas 1400 líneas con enlace en el README, recuento propio) por secciones: buscadores, dark web, redes, personas/empresas, dominios, medios, threat intel, LLM, otros.
- Qué hace bien: cobertura amplia y actualizada con frecuencia.
- Qué le falta: sin fichas ni evaluación de calidad; mezcla herramientas ofensivas y de personas.
- Estado: viva (push 2026-11-29).
- Licencia y reutilización: CC BY-SA 4.0 (LICENSE.txt del repo). Reutilizable con atribución y compartir igual; implicaría que nuestros derivados sean CC BY-SA. Recomendable usar solo enlaces y datos factuales.
- Fuentes: https://raw.githubusercontent.com/jivoi/awesome-osint/master/LICENSE.txt · https://api.github.com/repos/jivoi/awesome-osint

### Bellingcat — Online Investigation Toolkit
- URL: https://bellingcat.gitbook.io/toolkit · repo https://github.com/bellingcat/toolkit
- Idioma / país: en (ONG con sede en Países Bajos)
- Tipo: directorio con reseñas
- Tráfico estimado: bellingcat.com ~409K visitas/mes, rank global #124,614 (Similarweb, oct 2026, https://www.similarweb.com/website/bellingcat.com/)
- Qué ofrece: 12 categorías (mapas y satélites, geolocalización, imagen/vídeo, redes, personas, webs, empresas, conflicto, transporte, medio ambiente, archivo, organización de datos). Guías y reseñas de algunas herramientas.
- Qué hace bien: curación editorial y avisos honestos sobre limitaciones; enfoque periodístico y de verificación.
- Qué le falta: no da total de herramientas ni fecha de actualización; instalación mínima.
- Estado: viva (push 2026-11-22; 717 estrellas).
- Licencia y reutilización: la API de GitHub devuelve licencia `null`, no hay LICENSE ni licencia en la web. Tratar como todos los derechos reservados: solo enlazar. Preguntar a toolkit@bellingcat.com antes de reutilizar texto.
- Fuentes: https://api.github.com/repos/bellingcat/toolkit

### Bellingcat (guías y GitHub)
- URL: https://www.bellingcat.com · https://github.com/bellingcat
- Tipo: blog / herramientas propias
- Qué ofrece: guías, y herramientas propias como Auto Archiver (1.1k estrellas, MIT, push 2026-11-30) y Telegram Phone Number Checker (1.9k, MIT).
- Estado: viva. Licencia de las guías: sin verificar.
- Fuentes: https://api.github.com/repos/bellingcat/auto-archiver

### IntelTechniques (Michael Bazzell)
- URL: https://inteltechniques.com · panel https://inteltechniques.com/tools/
- Idioma / país: en, EE. UU.
- Tipo: herramienta (panel) + libro + formación
- Tráfico estimado: ~159K visitas/mes, rank global #248,568 (Similarweb, oct 2026)
- Qué ofrece: panel en el navegador con 25 categorías de búsqueda (buscadores, Facebook, X, Instagram, LinkedIn, correos, usuarios, nombres, teléfonos, mapas, dominios, IP, brechas, APIs…). Complementa «OSINT Techniques, 11th Edition» (Bazzell y Jason Edison). Se vende formación en vídeo y certificación OSIP.
- Qué hace bien: formularios que lanzan muchas búsquedas a la vez; declara que no registra consultas.
- Qué le falta: pensado para pantalla grande, difícil en móvil; herramientas rotas se dejan; incluye categorías de brechas y personas que habría que filtrar.
- Estado: viva (panel «Updated: August 15, 2026»; copyright hasta 2026).
- Licencia y reutilización: © todos los derechos reservados (sin licencia abierta vista). Nada reutilizable; solo referenciar.
- Fuentes: https://inteltechniques.com/tools/ · https://www.similarweb.com/website/inteltechniques.com/

### Sector035 — Week in OSINT
- URL: https://sector035.nl · https://sector035.nl/articles/category:week-in-osint
- Idioma / país: en, Países Bajos
- Tipo: newsletter / blog
- Tráfico estimado: sin dato
- Qué ofrece: resumen semanal de enlaces y herramientas. El listado que vi llegaba al nº 2024-31 (5 ago 2024), con menús hasta dic 2024.
- Estado: poco activa o sin verificar (la copia que leí quizá estaba cacheada; la portada sí carga). Comprobar manualmente la última entrada.
- Licencia y reutilización: sin licencia visible en portada; solo enlazar.
- Fuentes: https://sector035.nl/articles/category:week-in-osint

### Cyber Detective (cipher387) — osint_stuff_tool_collection
- URL: https://github.com/cipher387/osint_stuff_tool_collection
- Tipo: directorio
- Tráfico estimado: 9,338 estrellas (GitHub API, 2026-12-03)
- Qué ofrece: «cientos» de herramientas online por categorías; enlazado desde la cuenta de X @cyb_detective.
- Estado: viva (push 2026-12-01).
- Licencia y reutilización: GPL-3.0. Reutilizar datos obliga a copyleft; mejor solo usarla para descubrir.
- Fuentes: https://api.github.com/repos/cipher387/osint_stuff_tool_collection

### Malfrat's OSINT Map
- URL: https://github.com/Malfrats/OSINT-Map
- Tipo: directorio en árbol (con Discord «Malfrats Industries», sin nº de miembros)
- Tráfico estimado: 624 estrellas (GitHub API)
- Estado: viva (push 2026-10-27).
- Licencia y reutilización: MPL-2.0 (copyleft por archivo); datos reutilizables con atribución y condiciones.
- Fuentes: https://api.github.com/repos/Malfrats/OSINT-Map

### start.me (páginas de OSINT)
- URL: https://start.me/osint (la web devolvió 403 al acceso automático) · https://about.start.me/osint
- Tipo: directorio / páginas de marcadores de curadores (Technisette, Nixintel, «The Ultimate OSINT Collection»…)
- Tráfico estimado: sin dato. Nixintel's OSINT Resource List aparece con 475 enlaces en una tabla de terceros (sin verificar).
- Estado: viva (pero no pude abrir las páginas).
- Licencia y reutilización: contenido de cada curador, sin licencia abierta; solo enlazar. Índice útil: C3n7ral051nt4g3ncy/OSINT_Inception-links (237 estrellas, último push 2023-05-15, sin licencia).
- Fuentes: https://awesome.ecosyste.ms/projects/github.com%2Fc3n7ral051nt4g3ncy%2Fosint_inception-links (sin verificar)

### OSINT Curious Project
- URL: https://www.osintcurio.us
- Tipo: blog / vídeo / comunidad
- Tráfico estimado: YouTube ~24,300 suscriptores, 184 vídeos (tracker de terceros, jul 2026, sin verificar)
- Estado: abandonada, cerrada: «Our Last Post» del 2023-02-27; mantienen web y vídeos como archivo.
- Licencia y reutilización: no indicada. Solo enlazar.
- Fuentes: https://www.osintcurio.us

### i-intelligence — OSINT Handbook / Toolkit
- URL: https://i-intelligence.eu/resources/osint-toolkit (la ruta /resources/osint-handbook dio 404)
- Idioma / país: en, Austria/UE
- Tipo: manual (PDF) / directorio
- Qué ofrece: «Open Source Intelligence Tools and Resources Handbook»; según el buscador, la edición vigente es la de 2025 y las herramientas están revisadas por su equipo (sin verificar en la web).
- Estado: viva (edición 2025, sin verificar).
- Licencia y reutilización: sin verificar.
- Fuentes: https://i-intelligence.eu/resources/osint-toolkit

### OSINT Combine
- URL: https://www.osintcombine.com
- Idioma / país: en, Australia/Países Bajos
- Tipo: curso / plataforma / newsletter
- Qué ofrece: plataforma NexusXplore, Online Academy y cursos presenciales, CTF, newsletter «OSINT in Brief», OSINT Symposium (EE. UU. y Australia 2026), lista de herramientas gratuitas. Anuncia fusión con Kaseware.
- Estado: viva (© 2026, simposios 2026). Sin fechas por entrada.
- Licencia y reutilización: sin licencia; solo enlazar.
- Fuentes: https://www.osintcombine.com

### Trace Labs
- URL: https://www.tracelabs.org
- Idioma / país: en, Canadá
- Tipo: comunidad / CTF sin ánimo de lucro (personas desaparecidas)
- Qué ofrece: Search Party CTF periódico (el último visto: noviembre 2025), reglas, guías, Discord público (Slack mencionado en reglas antiguas). Nº de miembros: sin dato.
- Estado: viva (CTF 2025-11).
- Licencia y reutilización: sin verificar (web devolvió 403 al fetch; datos vía búsqueda).
- Fuentes: https://www.tracelabs.org/blog/search-party-ctf-2025-11 (sin verificar directamente)

### SANS (SEC497 / SEC587, antes SEC487)
- URL: https://www.sans.org/sec487
- Tipo: curso de pago
- Qué ofrece: SEC497 Practical OSINT (6 días presencial o 36 h online, certificación GOSI) y SEC587 Advanced OSINT. SEC487 fue su nombre en 2018 (Micah Hoffman). Precio: sin verificar.
- Estado: viva (eventos 2026; blog sobre el SANS OSINT Summit 2026).
- Licencia y reutilización: nada reutilizable. Sirve como programa de referencia.
- Fuentes: https://www.sans.org/sec487 · https://www.sans.org/blog/a-summary-of-2026-sans-osint-summit (vía búsqueda)

### GIJN (Global Investigative Journalism Network)
- URL: https://gijn.org
- Tipo: guías / red de periodistas
- Tráfico estimado: ~293K visitas/mes, rank #176,149 (Similarweb, oct 2026)
- Qué ofrece: guías de investigación digital y recursos. El fetch a /resource/ y /about/ dio 403; no pude comprobar la licencia (GIJN suele publicar en CC BY-NC, sin verificar).
- Estado: viva.
- Licencia y reutilización: sin verificar; solo enlazar.
- Fuentes: https://www.similarweb.com/website/gijn.org/

### OSINT Dojo
- URL: https://www.osintdojo.com
- Tipo: curso gratuito / retos para principiantes
- Qué ofrece: retos encadenados con insignias, FAQ, rangos y canal de YouTube; contacto por X, correo y Mastodon.
- Estado: sin verificar (sin fechas visibles).
- Licencia y reutilización: sin licencia visible.
- Fuentes: https://www.osintdojo.com

### Dutch OSINT Guy
- URL: https://www.dutchosintguy.com
- Tipo: blog / servicios (formación, talleres)
- Estado: viva (post del 25 de nov, año no mostrado, sobre riesgos de la IA en OSINT).
- Licencia y reutilización: sin licencia visible.
- Fuentes: https://www.dutchosintguy.com

### Hunchly
- URL: https://www.hunch.ly (la web responde 200)
- Tipo: herramienta de pago + blog. El blog (hunch.ly/resources) dio 403, así que sin verificar contenido y fechas.
- Fuentes: https://www.hunch.ly

### r/OSINT (Reddit)
- URL: https://www.reddit.com/r/OSINT (bloqueado al acceso automático)
- Tipo: foro
- Tráfico estimado: sin dato fiable; un agregador da ~92K miembros y otro ~257K con datos contradictorios (https://thehiveindex.com/communities/r-osint/, sin fecha, sin verificar)
- Estado: viva (sin verificar).

### Discord
- Project Owl (OSINT Community): 49,715 miembros, creado en dic 2018 (https://discord.com/servers/project-owl-the-osint-community-518979695702704132, snapshot sin fecha).
- BosINT: 3,632 miembros, creado jun 2024 (https://discord.com/servers/bosint-or-status--1250106338827178045, snapshot sin fecha).
- Trace Labs y Malfrats Industries: sin nº de miembros.

### Pendientes sin datos
- Canales de Telegram, canales de YouTube más seguidos (salvo OSINT Curious), podcasts (The OSINT Podcast, Privacy Security & OSINT Show), OSINT Essentials, First Draft / Verification Handbook, awesome lists alternativas: no se obtuvo dato fiable (ver Pendiente).

## Herramientas propias de este idioma o región (las que no son conocidas fuera)

Este ámbito es el inglés global, así que casi todo es conocido fuera. Rasgos destacables:
- Herramientas de periodismo como Auto Archiver y Aleph (OCCRP), con buen mantenimiento.
- Geolocalización: Overpass Turbo, SunCalc y Copernicus Browser, muy usados en verificación (Bellingcat, GIJN).
- Registros anglosajones (Companies House, SEC EDGAR, OpenSanctions, ICIJ Offshore Leaks).

## Huecos que vemos para OsintBook

1. Ningún directorio grande da ficha con instalación por plataforma, ejemplos y estado del proyecto; es el hueco central.
2. Falta una señal de «sigue viva o no»: muchas herramientas históricas están sin mantener (Twint archivado 2023, Holehe y Ignorant sin commits desde 2024, h8mail 2023, WhatsMyName archivado). Un campo de estado verificado sería diferencial.
3. Ningún directorio marca ética/riesgo (enumeración de cuentas, reconocimiento facial, brechas). Un campo «uso responsable» encaja con nuestro enfoque defensivo.
4. Caso de uso periodístico y de verificación (Bellingcat, GIJN) está en inglés; las traducciones al español de guías serían un hueco, pero hay que cuidar las licencias.
5. Plataformas móviles y Windows casi no se cubren en los directorios.

## Palabras clave y búsquedas habituales en este idioma (si las detectas)

OSINT tools, OSINT framework, awesome OSINT, OSINT cheat sheet, username search, reverse image search, geolocation OSINT, OSINT Framework alternatives, SOCMINT, GEOINT, Google dorks (no medido con herramienta de keywords).

## Pendiente / sin verificar

- Licencia de Bellingcat (guías y toolkit), GIJN, i-intelligence, Hunchly, Trace Labs.
- Suscriptores de r/OSINT, YouTube (Bazzell, OSINT Dojo…), canales de Telegram, podcasts, First Draft/Verification Handbook, OSINT Essentials, páginas de start.me (403).
- Última edición de Week in OSINT (la copia leída acababa en 2024).
- Precios (Hunchly, SANS, OSINT Industries). Varios sitios dieron 403 (GIJN, Trace Labs, Hunchly blog, Epieos, TGStat).
- En el CSV, `aparece_en` se calculó buscando el nombre como texto en `arf.json`, el README de awesome-osint y el de Cyber Detective; puede haber falsos positivos o negativos. Las filas con `verificado=no` solo se han visto en listas o en la web sin comprobación detallada. Tampoco se pudo consultar la API de GitHub para algunos repos tras agotar el límite de peticiones.
