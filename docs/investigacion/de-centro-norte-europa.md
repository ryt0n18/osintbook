# Alemán, neerlandés, polaco, nórdicos y otros — ecosistema OSINT
Fecha de la investigación: 2026-12-03 · Investigado por: subagente de centro y norte de Europa

## Resumen

- El ecosistema en estos idiomas es sobre todo **periodístico y de formación**, no de directorios de herramientas. No he encontrado un equivalente de OSINT Framework en alemán, neerlandés, polaco ni nórdico.
- Alemania: lo más sólido son las redes de periodismo (Netzwerk Recherche, CORRECTIV, BR Data, netzpolitik), cursos de pago (Fraunhofer) y los datos abiertos de OKF Deutschland (OffeneRegister, FragDenStaat).
- Países Bajos: `awesome-dutch-osint` es la mejor lista nacional (fuentes locales: registro mercantil, mapas, aviación). Bellingcat y Lighthouse Reports tienen base neerlandesa.
- Polonia: Sekurak/Securitum es el núcleo (artículos, libro, formación de Krzysztof Wosiński y Tomasz Turba). Casi todo es de pago o gratuito con registro.
- Nórdicos: solo he podido confirmar equipos de verificación (Faktisk en Noruega, Yle en Finlandia) y un congreso danés (OSINord). En sueco no encontré nada concreto.
- Suiza tiene una comunidad organizada (OSINT Switzerland). Austria: sin comunidad clara.
- Mucha búsqueda web resultó poco concluyente: lo que no abrí yo mismo va marcado `sin verificar`.

## Webs, directorios y comunidades

Todas las URLs de las fichas se abrieron en esta sesión salvo que diga lo contrario. Tráfico: `sin dato` en todas (no consulté Similarweb ni equivalentes).

## Alemán (Alemania, Austria, Suiza)

### Netzwerk Recherche
- URL: https://netzwerkrecherche.org/
- Idioma / país: de · Alemania
- Tipo: comunidad / asociación de periodistas
- Tráfico estimado: sin dato
- Qué ofrece: red de periodistas de investigación, conferencias, talleres, newsletter, apoyo a la investigación local y guías de libertad de información.
- Cómo lo organiza: cuatro áreas (conectar, fortalecer, financiar, premiar). Sección de Recherche con talleres y guías GIJN.
- Qué hace bien: contenido actual y orientado a periodistas locales; el 24-11-2026 publicó un artículo sobre OSINT local.
- Qué le falta: no es un directorio de herramientas.
- Estado: viva (newsletter 263 del 27-11-2026).
- Licencia y reutilización: no indicada; solo enlazar.
- Fuentes: https://netzwerkrecherche.org/

### Werkzeugkasten (Netzwerk Recherche)
- URL: https://werkzeugkasten.media
- Idioma / país: de · Alemania
- Tipo: blog / guía
- Tráfico estimado: sin dato
- Qué ofrece: guía abierta para fundar y gestionar medios nuevos. No es de herramientas OSINT pese al nombre.
- Cómo lo organiza: Gründen, Berichten, Erleben.
- Qué hace bien: ejemplos reales de proyectos.
- Qué le falta: sin relación directa con OSINT; sin fechas visibles.
- Estado: sin verificar (sin fechas visibles).
- Licencia y reutilización: no indicada. Nada reutilizable.
- Fuentes: https://werkzeugkasten.media

### netzpolitik.org
- URL: https://netzpolitik.org/tag/osint/
- Idioma / país: de · Alemania (versión en inglés de algunos artículos)
- Tipo: blog / medio
- Tráfico estimado: sin dato
- Qué ofrece: periodismo sobre vigilancia y derechos digitales; la etiqueta OSINT incluye una entrevista de 2022 sobre OSINT en Ucrania y artículos de contexto (IA en asilo, Clearview, Open Parliament TV).
- Cómo lo organiza: por etiquetas.
- Qué hace bien: contexto ético y legal.
- Qué le falta: no hay tutoriales; la etiqueta OSINT apenas se alimenta (el más reciente visto es de 1-7-2026).
- Estado: viva.
- Licencia y reutilización: textos propios bajo CC BY-NC-SA 4.0 (según su web). Se pueden citar y enlazar con atribución, y sin uso comercial. Las imágenes tienen licencias propias.
- Fuentes: https://netzpolitik.org/tag/osint/

### BR Data / BR Recherche (Bayerischer Rundfunk)
- URL: https://github.com/br-data (la web br.de bloqueó el acceso automático)
- Idioma / país: de · Alemania
- Tipo: comunidad de periodismo de datos (repositorios)
- Tráfico estimado: 57 seguidores en GitHub (2026-12-03)
- Qué ofrece: 51 repositorios con análisis reproducibles y apps periodísticas, todos MIT en los listados vistos; guía `open-source-guidelines` (27 estrellas).
- Cómo lo organiza: un repositorio por proyecto, por año.
- Qué hace bien: código abierto con licencia clara.
- Qué le falta: no son herramientas OSINT generales; el contenido de br.de no se pudo comprobar.
- Estado: viva (commits de nov 2026).
- Licencia y reutilización: MIT en los repos vistos. Se puede reutilizar código y metodologías con atribución.
- Fuentes: https://github.com/br-data

### CORRECTIV (Faktencheck, Lokal, CrowdNewsroom)
- URL: https://correctiv.org/faktencheck/ · https://correctiv.org/lokal · https://correctiv.org/crowdnewsroom/
- Idioma / país: de · Alemania
- Tipo: medio / red
- Tráfico estimado: sin dato
- Qué ofrece: verificación de hechos (hay un vídeo sobre geolocalizar fotos), red CORRECTIV.Lokal con «Recherche-Rezepte» (según resultados de búsqueda) y la plataforma CrowdNewsroom, de código abierto.
- Cómo lo organiza: por secciones (Faktencheck, Lokal).
- Qué hace bien: recursos gratuitos para periodistas locales.
- Qué le falta: no hallé una sección clara de tutoriales de herramientas OSINT.
- Estado: viva (último contenido 2-12-2026).
- Licencia y reutilización: no indicada en la página abierta. Solo enlazar.
- Fuentes: https://correctiv.org/faktencheck/ y los resultados de búsqueda sobre CORRECTIV.Lokal (sin abrir las páginas Lokal y CrowdNewsroom)

### Fraunhofer Academy / Cybersicherheit (cursos OSINT)
- URL: https://blog.academy.fraunhofer.de/?p=696 · https://www.cybersicherheit.fraunhofer.de (factsheets de los cursos)
- Idioma / país: de · Alemania
- Tipo: curso
- Tráfico estimado: sin dato
- Qué ofrece: curso presencial de dos días en Mittweida, 1.200 €, hasta 20 plazas (según resultado de búsqueda; precio y fechas sin verificar); otro para autoridades.
- Qué hace bien: temario con aspectos legales, documentación y metadatos.
- Qué le falta: de pago y presencial; no hay material gratuito.
- Estado: sin verificar.
- Licencia y reutilización: nada.
- Fuentes: resultado de búsqueda; no abrí las páginas.

### Otros cursos y artículos en alemán (solo vistos en búsqueda, `sin verificar`)
- c't 11/2022 «Open Source Intelligence» (heise), PDF hospedado en un servidor universitario: https://hhoegl.informatik.hs-augsburg.de/oss/ct.2022.11-Open-Source-Intelligence.pdf. Posible problema de derechos; no reutilizar.
- Firebrand Training (OSINT Practitioner), Hensoldt Academy, BDO, FES (taller de ética y OSINT): ofertas de pago de formación.
- Medium «Dein Einstieg in OSINT» (OSINTgeek): https://medium.com/@OSINTgeek/dein-einstieg-in-osint-1744974ac4b4.
- Springer: https://link.springer.com/article/10.1365/s43439-021-00042-7 (artículo académico).

### OSINT Switzerland
- URL: https://osintswitzerland.ch/
- Idioma / país: de/fr/en · Suiza
- Tipo: comunidad (asociación)
- Tráfico estimado: sin dato
- Qué ofrece: talleres, CTF, charlas, Discord, LinkedIn, membresía y tienda. Según búsqueda, organizó OScon en Zúrich (nov 2025). OSINT Night se celebró en Ginebra el 3-9-2026 (CheckFirst: https://checkfirst.network/event/osint-night/).
- Cómo lo organiza: por eventos.
- Qué hace bien: única comunidad nacional organizada que he visto en el ámbito alemán.
- Qué le falta: sin lista de herramientas ni recursos públicos en la home.
- Estado: viva (© 2026, eventos 2025-2026).
- Licencia y reutilización: © todos los derechos reservados. Solo enlazar.
- Fuentes: https://osintswitzerland.ch/, https://checkfirst.network/event/osint-night/

### FragDenStaat y OffeneRegister.de (OKF Deutschland)
- URL: https://fragdenstaat.de/info/ · https://offeneregister.de
- Idioma / país: de · Alemania
- Tipo: herramienta / datos
- Tráfico estimado: sin dato
- Qué ofrece: plataforma de solicitudes de información pública (repo `okfde/fragdenstaat_de`); registro mercantil alemán como datos abiertos con API SQL en CSV/JSON.
- Qué hace bien: datos abiertos con licencia clara y API.
- Qué le falta: OffeneRegister es un volcado, no un registro vivo.
- Estado: viva.
- Licencia y reutilización: datos de OffeneRegister bajo CC BY 4.0 (atribución a OpenCorporates). Licencia del código sin verificar. Solo para citarlos como fuente.
- Fuentes: https://offeneregister.de, https://fragdenstaat.de/info/

### abgeordnetenwatch.de
- URL: https://www.abgeordnetenwatch.de/ueber-uns
- Idioma / país: de · Alemania
- Tipo: herramienta (transparencia parlamentaria)
- Qué ofrece: perfiles y votaciones de diputados (Bundestag, UE, Länder), con una página de API (no revisé términos).
- Estado: viva (campaña de donaciones en curso).
- Licencia y reutilización: no indicada para el contenido. Solo enlazar.
- Fuentes: https://www.abgeordnetenwatch.de/ueber-uns

## Neerlandés (Países Bajos, Flandes)

### awesome-dutch-osint (wvanderp)
- URL: https://github.com/wvanderp/awesome-dutch-osint
- Idioma / país: nl/en · Países Bajos
- Tipo: directorio
- Tráfico estimado: 52 estrellas, 10 forks (2026-12-03)
- Qué ofrece: lista de ~45 fuentes locales (registro mercantil, BAG, PDOK, Delpher, P2000, RDW, KNMI, prensa).
- Cómo lo organiza: por categorías (empresas, personas, leyes, geo, espacio aéreo, coches, cosas, tiempo, otros, noticias).
- Qué hace bien: fuentes locales difíciles de encontrar en listas globales.
- Qué le falta: sin descripciones; no vi fecha del último commit (20 commits en total).
- Estado: sin verificar (no vi fecha).
- Licencia y reutilización: existe LICENSE.txt, pero no vi cuál. Hasta comprobarlo, tomar solo los enlaces.
- Fuentes: https://github.com/wvanderp/awesome-dutch-osint

### Dutch OSINT Guy (Nico Dekens)
- URL: https://github.com/Dutchosintguy
- Idioma / país: en · Países Bajos
- Tipo: blog / repos / formación
- Tráfico estimado: 370 estrellas (OSINT-Discord-resources), 267 repos (2026-12-03)
- Qué ofrece: listas de recursos, `OSINT-timeline` (Python, 35 estrellas), materiales de talleres SANS. Escribe en el blog de ShadowDragon (empresa que vende herramientas).
- Qué hace bien: listas de comunidades en Discord.
- Qué le falta: no vi licencias ni fechas; contenido en inglés; `osint_links` procede de una lista de RaidForums (origen discutible).
- Estado: sin verificar.
- Licencia y reutilización: sin verificar. No reutilizar `osint_links`.
- Fuentes: https://github.com/Dutchosintguy, https://www.sans.edu/profiles/nico-dekens

### Digital Digging (Henk van Ess)
- URL: https://digitaldigging.org (la URL mostró una página de Plesk vacía; el newsletter está en Substack, según búsqueda)
- Idioma / país: en · Países Bajos
- Tipo: newsletter
- Qué ofrece: búsquedas avanzadas e IA para investigación; autor de «Who Posted What?» y formador GIJN.
- Estado: sin verificar.
- Licencia y reutilización: sin verificar.
- Fuentes: https://reletter.com/publications/search-the-web-with-henk-van-ess (búsqueda, sin abrir)

### Follow the Money (FTM)
- URL: https://www.ftm.nl
- Idioma / país: nl · Países Bajos
- Tipo: medio (financiado por socios)
- Qué ofrece: periodismo de investigación sobre dinero y política. No hay sección de metodología o herramientas.
- Estado: viva (boletines diarios).
- Licencia y reutilización: nada.
- Fuentes: https://www.ftm.nl

### Lighthouse Reports
- URL: https://www.lighthousereports.com
- Idioma / país: en · Países Bajos (inferido del enlace ANBI; no declarado)
- Tipo: medio colaborativo
- Qué ofrece: investigaciones con medios socios y fichas de metodología (p. ej. restricciones en Cisjordania, estimación de edad por IA).
- Qué hace bien: publica metodologías.
- Qué le falta: no nombra herramientas.
- Estado: viva (podcast 26-11-2026, investigación 12-11-2026).
- Licencia y reutilización: no indicada. Solo enlazar.
- Fuentes: https://www.lighthousereports.com

### Bellingcat (sede en NL)
- URL: https://www.bellingcat.com/resources/ · https://github.com/bellingcat/toolkit
- Idioma / país: en (sitio en 6 idiomas incl. alemán) · Países Bajos
- Tipo: directorio / blog
- Tráfico estimado: 717 estrellas, 119 forks en el repo del toolkit (2026-12-03)
- Qué ofrece: guías, el toolkit (Online Investigation Toolkit 2.0 en GitBook, sincronizado a GitHub) y retos de geolocalización (uno el 1-12-2026).
- Qué le falta aquí: esto lo cubren otros; relevante para nosotros por su versión alemana.
- Estado: viva.
- Licencia y reutilización: no visible en el repo. Sin verificar.
- Fuentes: https://www.bellingcat.com/resources/, https://github.com/bellingcat/toolkit

### CTIVD (supervisor de inteligencia NL)
- URL: https://english.ctivd.nl/binaries/ctivd-eng/documenten/review-reports/2022/09/19/index/CTIVD+NR74+Toezichtsrapport+ENG.pdf
- Tipo: marco legal (informe de supervisión)
- Qué ofrece: define el OSINT en NL y distingue OSINT automatizado (software) de manual. Útil para una sección de marco legal.
- Estado: sin verificar (solo visto en búsqueda; informe del 2022).

## Polaco

### Sekurak (OSINT) / Securitum
- URL: https://sekurak.pl/tag/osint/
- Idioma / país: pl · Polonia
- Tipo: blog / curso
- Tráfico estimado: sin dato
- Qué ofrece: artículos frecuentes (el 20-10-2026 uno sobre detectar tiendas falsas con técnicas OSINT), series «Czwartki z OSINT-em» y «OSINT Hints» de Krzysztof Wosiński, sesiones gratuitas de Tomasz Turba (más de 2000 asistentes en 2026) y la formación «Narzędziownik OSINT 3.0».
- Qué hace bien: contenido regular, mezcla OSINT con OPSEC y avisa de repositorios falsos con malware (29-12-2025).
- Qué le falta: formación de pago; sin directorio de herramientas.
- Estado: viva.
- Licencia y reutilización: © Sekurak, sin licencia de contenido visible. Solo enlazar.
- Fuentes: https://sekurak.pl/tag/osint/

### Libro «OSINT: Nowy wymiar poszukiwań w sieci» (Wosiński)
- URL: https://cdn.sekurak.pl/tt/osint-ghk19835rxz/osint-kw-free-xdfop254a.pdf (fragmento gratuito)
- Idioma / país: pl · Polonia
- Tipo: libro
- Qué ofrece: unas 200 páginas, Securitum 2024 (ISBN 978-83-968874-3-6, según búsqueda); versión impresa agotada según Sekurak. El libro completo es de pago.
- Licencia y reutilización: nada.
- Fuentes: https://sekurak.pl/tag/osint/

### Recursos académicos y oficiales polacos
- Daniel Mider, «Wywiad jawnoźródłowy w internecie: kategoryzacja i ewaluacja narzędzi wyszukiwawczych» (Przegląd Bezpieczeństwa Wewnętrznego, nr 31, 2024): https://ejournals.eu/czasopismo/przeglad-bezpieczenstwa-wewnetrznego/artykul/wywiad-jawnozrodlowy-w-internecie-kategoryzacja-i-ewaluacja-narzedzi-wyszukiwawczych. Clasifica las herramientas en integradas, aplicaciones y repositorios de enlaces. Sin verificar el contenido completo.
- Guía de la Policía sobre técnicas de «biały wywiad»: https://sppila.policja.gov.pl/download/301/321776/Wykorzystanietechnikbialegowywiaduwprocesiewykrywczym.pdf (solo visto en búsqueda).
- Discord OSINT Hub (repo oryon-osint-hub): https://www.github.com/oryon-osint-hub/discord-osint-hub (sin verificar).
- Demagog, podcast con Wosiński: https://demagog.org.pl/podcast/krzysztof-wosinski-i-wszystkie-sekrety-bialego-wywiadu/ (sin abrir).
- «Fundacja Reporterów» / Fundacja OSINT: no confirmé su existencia ni actividad.

## Nórdicos (sueco, noruego, danés, finés)

### Faktisk.no — Faktisk Verifiserbar (Noruega)
- URL: https://www.faktisk.no
- Idioma / país: no · Noruega
- Tipo: medio de verificación
- Qué ofrece: según búsqueda, el equipo Faktisk Verifiserbar (2022) coordinó una operación OSINT con 32 periodistas de 12 medios durante la guerra de Ucrania. Artículo académico en JASIST 2025 (DOI 10.1002/asi.24970). La home no muestra una sección de guías.
- Estado: viva (contenido de nov 2026).
- Licencia y reutilización: no indicada.
- Fuentes: https://www.faktisk.no, resultados de búsqueda

### Yle — equipo de verificación (Finlandia)
- URL: https://yle.fi/a/74-20123299 (solo vista en búsqueda)
- Idioma / país: fi/sv · Finlandia
- Tipo: equipo periodístico
- Qué ofrece: equipo bilingüe de verificación que usa herramientas abiertas y de pago; correo de tips verifiointi@yle.fi.
- Estado: sin verificar.

### OSINord (Dinamarca)
- URL: sin verificar (anuncio en LinkedIn)
- Qué ofrece: congreso inaugural en Copenhague el 2-9-2026, según un post de LinkedIn.
- Estado: sin verificar.
- Fuentes: https://dk.linkedin.com/in/alihayat

### Otros daneses
- OSINT-portal para periodistas (trabajo de alumnos de Roskilde): https://rucforsk.ruc.dk/ws/files/99641453/Journalistisk_innovation_E23_eksamen___OSINT_Portalen.pdf (idea de hueco; sin verificar).
- Estudio RUC sobre cuentas OSINT danesas en Twitter/X (2023, sin verificar).
- Lex.dk define OSINT como «åben kildeefterretning»: https://lex.dk/OSINT.

### Sueco
- Sin hallazgos. La búsqueda de «Researchgruppen» no dio resultados y no puedo confirmar qué es.

## Otros países europeos

### InformNapalm (Ucrania, multilingüe)
- URL: https://informnapalm.rocks/
- Idioma / país: uk/en y más de 20 idiomas incl. alemán, neerlandés, polaco, sueco, noruego y danés
- Tipo: comunidad de voluntarios
- Tráfico estimado: sin dato
- Qué ofrece: más de 1.800 investigaciones traducidas, base de pruebas sobre la agresión rusa. Fundada en 2014 por Roman Burko e Irakli Komaxidze (según búsqueda).
- Estado: viva (artículo de aniversario en marzo de 2026, según búsqueda; la home no muestra fechas).
- Licencia y reutilización: investigaciones bajo CC BY 4.0 según su web. Reutilizable con atribución. Etiquetada `revisar` porque algunas investigaciones identifican personas y usan datos filtrados.
- Fuentes: https://informnapalm.rocks/

### CheckFirst (OSINT Night)
- URL: https://checkfirst.network/event/osint-night/
- Qué ofrece: organización de entorno informativo; página del evento de Ginebra (3-9-2026, ya celebrado).

## Herramientas propias de este idioma o región (las que no son conocidas fuera)

Detalle en el CSV (18 filas). Destacan:
- Alemania: OffeneRegister.de (CC BY 4.0), FragDenStaat, abgeordnetenwatch, CrowdNewsroom, Open Parliament TV.
- Países Bajos: OpenKVK, Delpher, Topotijdreis, PDOK, BAG Viewer, RDW Kentekencheck (revisar), alarmeringen.nl (revisar). Todas solo vistas en `awesome-dutch-osint` y con 403 en las que intenté abrir.
- Noruega: API del Enhetsregisteret (Brønnøysund), licencia NLOD 2.0, sin clave para los endpoints públicos.
- Polonia: Rejestr.io (403, todo sin verificar).
- Sin verificar: registros mercantiles suecos, daneses (CVR) y finlandeses (PRH); no los abrí.

## Huecos que vemos para OsintBook

1. **Directorio por país de fuentes locales y registros** (empresas, mapas, vehículos, tribunales). Solo existe como lista aislada en NL; en alemán, polaco y nórdicos no lo encontré.
2. **Guías por idioma** con palabras clave locales: casi todo lo alemán y polaco es de pago o está en artículos sueltos.
3. **Marco legal y ético por país** (RGPD, informe CTIVD, GDPR en registros): pocos lo tratan; es un hueco defensivo claro.
4. **Fichas honestas sobre listas «cuestionables»** (p. ej. RaidForums en `osint_links`, repositorios con malware según Sekurak).
5. **Sueco y danés** prácticamente sin cobertura que haya podido encontrar.

## Palabras clave y búsquedas habituales en este idioma (si las detectas)

Palabras que aparecen en títulos y búsquedas; no son volúmenes de búsqueda.

- Alemán: «OSINT Recherche», «OSINT Tools», «OSINT Kurs», «Linkliste Recherche», «Google-Suchoperatoren», «Metadaten», «Geolokalisierung», «Handelsregister», «Informationsfreiheit».
- Neerlandés: «OSINT tools», «openbronnenonderzoek», «KVK Handelsregister», «bronnen», «open source onderzoek».
- Polaco: «OSINT narzędzia», «biały wywiad», «wywiad jawnoźródłowy», «OSINT i OPSEC», «narzędziownik OSINT».
- Sueco: «OSINT verktyg», «källkritik» (sin resultados útiles).
- Noruego: «verifisering», «kildekritikk», «verktøy».
- Danés: «åben kildeefterretning», «OSINT redskaber».
- Finés: «avoimet lähteet», «verifiointi», «OSINT työkalut».

## Pendiente / sin verificar

- Tráfico de todas las webs (sin consulta a Similarweb u otros).
- Licencias de awesome-dutch-osint, Bellingcat toolkit, Dutch OSINT Guy, FragDenStaat (código).
- Bloqueos 403: br.de, rejestr.io, openkvk.nl, delpher.nl. Digital Digging mostró página vacía.
- Fraunhofer (precio y fechas), Yle, OSINord, CrowdNewsroom, Open Parliament TV (solo vistos en búsquedas).
- Registros mercantiles de Suecia, Dinamarca y Finlandia; Austria; comunidad OSINT en neerlandés/Flandes; Fundacja Reporterów.
- Nixintel: no cubierto (como se dijo, solo si nadie más lo cubre).
