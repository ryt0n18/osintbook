# Ruso (y Bielorrusia) — ecosistema OSINT
Fecha de la investigación: 2026-12-03 · Investigado por: subagente ru-uk

## Resumen
- El OSINT en ruso se reparte entre Habr (artículos y listas anuales), Codeby (foro, academia y cursos de pago), canales de Telegram y comunidades pequeñas como «OSINT mindset». El referente técnico es Maigret, de soxoj (origen ruso, MIT, activo hoy).
- Hay un fenómeno propio que OsintBook debe tratar con cuidado: el «пробив» (consulta de datos personales en bases filtradas), vendido sobre todo mediante bots de Telegram. Es doxing/venta de datos: se documenta como fenómeno y se marca `excluir`.
- Mucho contenido ruso mezcla OSINT legítimo (empresas, geolocalización, verificación) con búsqueda de personas en bases filtradas. Para una web educativa hace falta separar ambos.
- Casi todas las webs rusas útiles tienen contenido protegido por derechos: reutilizable solo como enlaces. Varias webs bloquean el acceso automático (403).
- Hueco claro: no encontré un directorio en ruso estructurado y mantenido con fichas por herramienta y aviso legal. Las «подборки» de Habr son listas por año.

## Webs, directorios y comunidades

### Habr (artículos OSINT)
- URL: https://habr.com/ru/articles/895272 (ejemplo de compilación 2025 de herramientas gratuitas); más: https://habr.com/en/articles/990152, https://habr.com/ru/articles/1022376
- Idioma / país: ru (también en)
- Tipo: blog (plataforma de autores)
- Tráfico estimado: sin dato
- Qué ofrece: compilaciones anuales de herramientas gratuitas (2022-2025), artículos sobre Telegram-OSINT, email (Mosint), SOCMINT en VK. Según la búsqueda, también aparecen páginas de inicio OSINT (Start, Hopain Tools, IntelligenceX).
- Cómo lo organiza: por autor y año, sin taxonomía común.
- Qué hace bien: mucha actualidad y casos del entorno ruso (VK, Yandex, Telegram), que Occidente cubre poco.
- Qué le falta: no hay curación; las listas envejecen; parte de los artículos trata búsqueda de personas sin marco ético.
- Estado: viva (artículos de 2026 en los resultados; sin verificar fechas exactas por artículo)
- Licencia y reutilización: derechos del autor de cada artículo; solo enlazar. Sin verificar los términos de Habr.
- Fuentes: https://habr.com/ru/articles/895272 · resultados de búsqueda "OSINT инструменты обзор Habr" (2026-12-03). No abrí cada artículo: sin verificar su contenido.

### Codeby.net (foro)
- URL: https://codeby.net/
- Idioma / país: ru
- Tipo: foro
- Tráfico estimado: sin dato de Similarweb. Estadística del foro publicada en su portada (2026-12-03): 168.358 usuarios registrados, 54.067 hilos, 350.440 mensajes.
- Qué ofrece: foro de seguridad informática con sección «OSINT и Форензика» (unos 225 hilos, 1,0k mensajes), catálogo de herramientas, HackerLab (CTF) y Academia.
- Cómo lo organiza: secciones por tema; el OSINT es una sección pequeña dentro de un foro de pentesting.
- Qué hace bien: comunidad grande y activa (último mensaje el mismo día de la consulta), catálogo de herramientas.
- Qué le falta: el OSINT es minoritario; no vi reglas sobre datos personales (sin verificar la página de reglas).
- Estado: viva (actividad del 2026-11-23 y del mismo día de la consulta)
- Licencia y reutilización: foro con contenido de usuarios; solo enlaces.
- Fuentes: https://codeby.net/ (abierto 2026-12-03)

### Academia Codeby: curso «OSINT: технология боевой разведки»
- URL: https://career.habr.com/courses/6200-osint-tehnologiya-boevoy-razvedki (listado en Habr Karyera); web oficial sin verificar
- Idioma / país: ru
- Tipo: curso (de pago)
- Tráfico estimado: sin dato
- Qué ofrece: curso de 1 mes centrado en el segmento ruso de internet; temas: datos personales, perfilado, investigación de incidentes, seguridad de personal. Precio listado 77 990 RUB (en el listado; otra página habla de subida de precio el 1 de diciembre).
- Cómo lo organiza: curso con certificado.
- Qué hace bien: enfoque en fuentes rusas.
- Qué le falta: de pago, sin reseñas independientes encontradas; el temario de perfilado y datos personales exige marco legal.
- Estado: viva (oferta de matrícula en noviembre 2026 según la búsqueda)
- Licencia y reutilización: nada.
- Fuentes: resultado de WebSearch (2026-12-03), sin abrir la página del curso: sin verificar.

### OSINT mindset (comunidad de soxoj)
- URL: https://habr.com/en/users/OSINT_mindset · Telegram t.me/osint_mindset (según perfil de GitHub de soxoj)
- Idioma / país: ru
- Tipo: comunidad / canal
- Tráfico estimado: «19к подписчиков» en Telegram (autodeclarado en su perfil de Habr, consulta 2026-12-03; no contrastado). 34 seguidores en Habr.
- Qué ofrece: escena OSINT independiente en Rusia: eventos, podcasts, herramientas, ayuda para empleo, foro de formación.
- Cómo lo organiza: canal y chat; sin verificar.
- Qué hace bien: perfil técnico y ético serio (detrás está el autor de Maigret).
- Qué le falta: poca presencia fuera de Telegram; en Habr solo 6 artículos y última actividad 2025-02-27.
- Estado: poco activa en Habr (prueba: última actividad 2025-02-27); el canal de Telegram sin verificar.
- Licencia y reutilización: enlaces.
- Fuentes: https://habr.com/en/users/OSINT_mindset · https://github.com/soxoj

### soxoj — repositorios y base de conocimiento SOWEL
- URL: https://github.com/soxoj · https://soxoj.com
- Idioma / país: en (autor de origen ruso, hoy en Ámsterdam según su perfil)
- Tipo: herramienta / directorio
- Tráfico estimado: Maigret 41,5k estrellas, 3,4k forks (GitHub, 2026-12-03)
- Qué ofrece: Maigret, socid-extractor, osint-namecheckers-list, telegram-bot-dumper, awesome-osint-mcp-servers, y base SOWEL (sowel.soxoj.com, sin abrir).
- Qué hace bien: herramientas bien mantenidas y listas curadas.
- Qué le falta: todo en inglés técnico, sin tutoriales para principiantes.
- Estado: viva (Maigret: último push 2026-12-03 según la API de GitHub)
- Licencia y reutilización: MIT en Maigret, socid-extractor y namecheckers-list (verificado vía API de GitHub): se pueden reutilizar los datos y enlazar.
- Fuentes: https://api.github.com/repos/soxoj/maigret · https://github.com/soxoj

### The Insider (RU/EN)
- URL: https://theins.press/en (versión rusa enlazada desde ahí)
- Idioma / país: en y ru
- Tipo: medio de investigación
- Tráfico estimado: sin dato
- Qué ofrece: investigaciones, verificación, base de datos «Killed in the war», proyecto Fakesperts.
- Qué hace bien: periodismo con OSINT aplicado.
- Qué le falta: la portada no describe el método; no hay sección educativa visible. Su relación con Bellingcat no se vio en la portada.
- Estado: viva (artículo del 2026-11-28)
- Licencia y reutilización: sin verificar; solo enlaces.
- Fuentes: https://theins.press/en

### Telemetr (analítica de canales de Telegram)
- URL: https://telemetr.me / https://telemetr.io
- Idioma / país: ru / en
- Tipo: herramienta (directorio de canales)
- Tráfico estimado: sin dato. Bellingcat lo incluye en su toolkit (https://bellingcat.gitbook.io/toolkit/more/all-tools/telemetrio).
- Qué ofrece: catálogo y rankings de canales por país y categoría, seguimiento y API; comprobación de inflado de suscriptores.
- Qué le falta: no encontré un ranking OSINT concreto. Lista de «mejores canales OSINT en ruso» queda pendiente.
- Estado: viva (sin verificar fecha)
- Licencia y reutilización: nada.
- Fuentes: resultados de búsqueda (2026-12-03).

### Cursos en Stepik y Skillbox
- URL: https://stepik.org/course/235619/promo · https://stepik.org/268407 · https://skillbox.ru/course/josint/
- Idioma / país: ru
- Tipo: curso
- Tráfico estimado: sin dato
- Qué ofrece: cursos introductorios de OSINT en plataformas comerciales.
- Estado: sin verificar
- Licencia y reutilización: nada.
- Fuentes: resultado de búsqueda; no abiertos.

### SecurityLab.ru (blog «Топ-инструменты для OSINT-разведки»)
- URL: https://www.securitylab.ru/blog/personal/Technolady/354845.php
- Idioma / país: ru
- Tipo: blog / medio de seguridad
- Qué ofrece: reseñas de herramientas OSINT; sin verificar el contenido.
- Estado: sin verificar. Licencia: solo enlace.
- Fuentes: resultado de búsqueda.

### Bots de Telegram de búsqueda de personas («пробив») — excluir
- URL: no se enlazan bots concretos.
- Idioma / país: ru
- Tipo: herramienta (fenómeno)
- Qué ofrece: consulta por teléfono, DNI, matrícula, etc. sobre bases filtradas y scraping. Según Habr/Roskachestvo y prensa, parte de los datos viene de parseo de fuentes abiertas y parte de filtraciones; una fuente cifra los ingresos de bots populares en hasta 200 M RUB/año (sin verificar la cifra).
- Reacción oficial: Roskomnadzor afirma que desde principios de año (2026) cesó la actividad de 978 bots y 167 espejos, y acusa a Telegram de complicidad por eliminar solo unos 100 a la semana (Novaya Gazeta, feb 2026). Un bot se presentaba como «detective» con OSINT: usar la palabra OSINT no legitima la entrega de datos.
- Estado: viva y cambiante (se cierran y reabren).
- Licencia y reutilización: nada. `apto=no`.
- Fuentes: https://habr.com/ru/post/546112 · https://novayagazeta.ru/amp/articles/2026/02/20/roskomnadzor-obvinil-telegram-v-posobnichestve-probivu-lichnykh-dannykh-messendzher-ezhenedelno-udaliaet-100-takikh-servisov-no-etogo-malo-news · https://meduza.io/news/2021/03/09/roskomnadzor-potreboval-ot-telegram-zablokirovat-botov-prodayuschih-lichnye-dannye-rossiyan · https://www.dp.ru/a/2026/07/11/cifrovoe-dose-za-kopejki (solo vistos en resultados de búsqueda).

### Belarusian Hajun (Bielorrusia, cerrado)
- URL: https://en.wikipedia.org/wiki/Belarusian_Hajun_project
- Idioma / país: be / ru
- Tipo: canal / proyecto OSINT militar
- Qué ofrecía: seguimiento de movimientos militares rusos y bielorrusos en Bielorrusia por Telegram, fundado por Anton Motolko.
- Estado: abandonada. Según Wikipedia, anunció el cierre hacia el 2025-02-07 tras un hackeo de su base de contactos; hubo detenciones (Viasna: al menos 88 a octubre; sin verificar el año exacto). Lección de OPSEC para OsintBook: proteger a los colaboradores.
- Licencia y reutilización: nada.
- Fuentes: resultado de búsqueda https://kyivindependent.com/belarus-detains-at-least-88-over-alleged-ties-to-military-monitoring-group-belarusian-hajun/

## Herramientas propias de este idioma o región
- Maigret (nombres de usuario en ~6k sitios, incluye sitios rusos como VK), socid-extractor, mailcat (Apache-2.0, repo de sharsil), osint-namecheckers-list. Ver CSV.
- Servicios rusos que aparecen en Habr (por ejemplo 220vk para actividad de VK): sin verificar y de riesgo ético; no incluidos en el CSV.

## Huecos que vemos para OsintBook
1. Un directorio en ruso con aviso legal visible (152-FZ, ley de datos personales rusa; sin verificar los artículos exactos) que separe OSINT de «пробив».
2. Guía de OSINT del ecosistema ruso (VK, OK, Yandex, Telegram, registros abiertos) en español e inglés: casi no hay.
3. Ficha educativa sobre Telegram-bots de doxing: qué son, riesgos para quien los usa, cómo pedir que borren tus datos.
4. Lecciones de OPSEC para investigadores en entornos represivos (caso Hajun).

## Palabras clave y búsquedas habituales en este idioma
- «OSINT инструменты», «разведка по открытым источникам», «OSINT курс»: carga neutra.
- «пробив» (jerga: consultar datos de una persona en bases filtradas), «пробить по номеру», «поиск по номеру телефона бот», «утечки баз»: carga ética alta, uso casi siempre ilegal.
- «деанон», «поиск человека»: carga alta; mezclan OSINT con doxing.
- «геолокация по фото», «поиск по нику»: carga neutra.

## Pendiente / sin verificar
- Canales de Telegram OSINT con muchos suscriptores: no pude obtener rankings (Telemetr no devolvió una lista).
- Términos de Habr y Codeby; web oficial de Academia Codeby; Hopain Tools, Start y otros inicios; SecurityLab, Stepik, Skillbox sin abrir.
- Artículos legales rusos aplicables (de memoria: art. 137 UK, 13.11 KoAP; no confirmados).
- Sin cubrir: georgiano, rumano, bielorruso más allá de Hajun.
