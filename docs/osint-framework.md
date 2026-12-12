# Criba de OSINT Framework

Fecha: 2026-12-12 · Fuente: [OSINT Framework](https://osintframework.com), datos de su repositorio
[`lockfale/OSINT-Framework`](https://github.com/lockfale/OSINT-Framework) (`public/arf.json`, licencia MIT).

Objetivo: saber cuáles de las herramientas de OSINT Framework pueden tener ficha en OsintBook y en qué orden.
De la lista solo se toman nombres y enlaces; los textos de las fichas se redactan desde cero (`CLAUDE.md` §6).

La tabla completa, enlace por enlace, está en [`investigacion/osint-framework.csv`](investigacion/osint-framework.csv).

## Resultado

De las 1171 entradas de la lista (1111 enlaces distintos):

| Estado | Cuántos | Qué significa |
|---|---|---|
| candidata | 422 | Puede tener ficha. Prioridad: 37 alta, 81 media, 304 baja |
| revisar | 10 | Duda real por §2: no se publica hasta que se decida |
| descartada | 97 | Prohibida por §2; añadida a [`descartes.md`](descartes.md) |
| no-herramienta | 345 | Dork, plataforma, lista, curso, genérica o fuera del enfoque |
| muerta | 191 | No responde, cerró o está obsoleta (alguna puede ser una caída pasajera) |
| duplicada | 86 | Mismo enlace o misma herramienta que otra fila |
| publicada | 20 | Ya tiene ficha en OsintBook |

Candidatas por categoría sugerida: `dominios-dns` 57, `inteligencia-amenazas` 50, `redes-sociales` 35, `imagenes-video` 32, `mapas-satelite` 27, `ip-infraestructura` 25, `buscadores` 24, `empresas-finanzas` 22, `archivo-web` 18, `transporte` 17, `criptomonedas` 16, `navegacion-opsec` 15, `correos` 14, `noticias-desinformacion` 14, `gobierno-registros` 14, `codigo-fuente` 11, `personas-usuarios` 9, `geolocalizacion` 5, `telefonos` 5, `frameworks-automatizacion` 4, `utilidades` 3, `wifi-radio` 2, `dark-web` 2, `analisis-visualizacion` 1.

## Cómo se ha hecho

1. **Enlaces vivos.** Cada URL se abrió con `curl` (navegador simulado, 25 s, hasta 8 redirecciones) y se
   reintentaron los fallos por tiempo. Muerta = el dominio no existe, rechaza la conexión, tiene el
   certificado roto, da 404/410/5xx o la propia lista la marca como cerrada u obsoleta. Un 403 cuenta como
   viva: muchas webs bloquean a los programas pero funcionan en el navegador.
2. **Repositorios.** En los de GitHub se miraron estrellas, si está archivado y la fecha del último cambio.
3. **Cruce** con las fichas publicadas y con `investigacion/herramientas.csv` (fase 0): 194 candidatas ya
   estaban allí como aptas.
4. **Revisión una a una** de los 1097 enlaces que no estaban publicados ni repetidos (nombre, enlace y
   descripción), con los límites de `CLAUDE.md` §2.
5. **Prioridad** (orientativa, decide el orden de las tandas):
   - **alta**: imprescindible y muy conocida en OSINT (en todas las listas de referencia, o repositorio con
     miles de estrellas y vivo);
   - **media**: útil y conocida;
   - **baja**: de nicho, regional, de pago caro o sin mantener.

La categoría es solo una **sugerencia** para empezar; la definitiva se decide al hacer la ficha (1-3 categorías).

## Candidatas de prioridad alta (37)

| Categoría | Herramientas |
|---|---|
| `archivo-web` | Archive.is |
| `buscadores` | Google |
| `correos` | Hunter, MxToolbox, theHarvester |
| `criptomonedas` | Etherscan |
| `dominios-dns` | BuiltWith, Censys, DNS Dumpster, DNS Twist, DomainTools Whois, Recon-ng, ViewDNS.info, Wappalyzer |
| `empresas-finanzas` | Companies House, OCCRP Aleph, OpenCorporates, OpenSanctions |
| `imagenes-video` | Forensically, Google Images, Yandex Images |
| `inteligencia-amenazas` | AlienVault Open Threat Exchange |
| `ip-infraestructura` | Amass, Hurricane Electric BGP Toolkit, Nmap, Subfinder |
| `mapas-satelite` | Google Earth, Google Maps, OpenStreetMap |
| `navegacion-opsec` | Tor Download |
| `noticias-desinformacion` | FotoForensics, InVID-WeVerify Verification Plugin |
| `personas-usuarios` | WhatsMyName Web |
| `transporte` | ADS-B Exchange, Flightradar24.com |
| `utilidades` | CyberChef |
| `wifi-radio` | WiGLE: Wireless Network Mapping |

## Candidatas de prioridad media (81)

| Categoría | Herramientas |
|---|---|
| `archivo-web` | Change Detection, VisualPing |
| `buscadores` | Bing, Google Scholar, Yandex |
| `codigo-fuente` | GitLeaks, JADX, MobSF, PublicWWW |
| `correos` | Email Reputation, Epieos Email Tool, GHunt, Holehe, Hudson Rock, Reacher Github |
| `criptomonedas` | Arkham Intelligence, Blockchair |
| `dark-web` | Ahmia |
| `dominios-dns` | Criminal IP Search, DNS Recon, dnstwister, Domain Dossier, Netlas.io, Robtex, SEMrush, SimilarWeb, Sublist3r, WhatWeb, ZoomEye.ai |
| `empresas-finanzas` | Crunchbase, ICIJ Offshore Leaks Database, OFAC Sanctions List Search, SEC.gov - EDGAR |
| `frameworks-automatizacion` | Photon |
| `geolocalizacion` | Picarta, Search YouTube by Location |
| `gobierno-registros` | Political MoneyLine |
| `imagenes-video` | Bing Images, C2PA Verify, FOCA, SauceNAO |
| `inteligencia-amenazas` | Any Run, Cisco Talos, Grey Noise, Hybrid Analysis, IBM X-Force Exchange, IP Void, JoeSandbox Document Analyzer, Malware Information Sharing Platform, Mitre TTPs, OPSWAT Meta Defender, PhishTank, Pulsedive, Shadowserver Foundation, Sucuri SiteCheck, URL Void |
| `ip-infraestructura` | cloud_enum, Hacker Target - Reverse DNS, IP2Location.com, Masscan, MaxMind Demo, Onyphe |
| `mapas-satelite` | EarthExplorer, Flash Earth, LiveUaMap, Overpass Turbo, Wayback Imagery, Yandex.Maps |
| `navegacion-opsec` | Browser Leaks, Kali Linux OS, Tails Live OS |
| `noticias-desinformacion` | Google Trends, ImgOps |
| `personas-usuarios` | GitFive, Namechk |
| `redes-sociales` | Social Searcher, TGStat, Unfurl |
| `telefonos` | PhoneInfoga |
| `transporte` | Global Fishing Watch, Vessel Finder |

Las 304 de prioridad baja están en la tabla completa (filtra `estado = candidata` y `prioridad = baja`).

## Dudosas (10 siguen en duda)

La criba dejó 67 herramientas dudosas por §2. El 2026-12-12 Álvaro pidió revisarlas con las normas en la mano:

- **10 entran** como candidatas, con fichas centradas en el uso defensivo (comprobar lo que hay sobre uno mismo):
  GHunt, Holehe, Epieos, FootprintIQ, FamilySearch, Find A Grave, BillionGraves, Finnik, Hudson Rock y Ahmia.
- **47 no entran** y pasan a [`descartes.md`](descartes.md): buscadores de personas, identificación de titulares
  de teléfonos, ver perfiles a escondidas, datos filtrados, contraseñas por defecto, identidades falsas…
- **10 siguen en duda** y no se publican mientras tanto (`CLAUDE.md` §2: «si dudas, no la publiques»). Las
  decisiones están en las tareas «Decidir si entran: …» del tablero.

| Herramienta | Por qué sigue en duda |
|---|---|
| WikiLeaks Search | Documentos filtrados. Fuente periodística de interés público, pero publica documentos filtrados con datos personales. |
| findmypast.com | Genealogía con datos de personas. Genealogía de pago del Reino Unido; mismo caso que Ancestry. |
| Ancestry.com | Genealogía con datos de personas. Genealogía de pago; mezcla registros históricos con datos de personas vivas. |
| Regrid (US Only) | Muestra propietarios de parcelas. Mapa de parcelas muy útil, pero muestra propietarios. |
| judyrecords | Causas judiciales con nombres de particulares. Causas judiciales públicas de EE. UU.; CourtListener (ya candidata) cubre lo mismo con menos datos personales. |
| GeoSpy | Geolocaliza fotos de personas con IA. Geolocaliza fotos con IA; útil para verificar, pero también para localizar a personas. Su acceso se ha restringido. |
| Cryptome | Archivo de documentos filtrados. Mismo caso que WikiLeaks. |
| TorBot | Rastreador de servicios .onion. Rastreador de servicios .onion; la ficha debería quedarse en lo informativo. |
| Onioff | Rastreador de servicios .onion. Igual que TorBot; sin cambios desde 2022. |
| This Person Does Not Exist | Genera caras falsas para perfiles. Se usa para cuentas ficticias de investigación, pero también para suplantar. |

## Por qué no son herramientas (345)

| Motivo | Cuántas |
|---|---|
| Herramienta genérica (traductor, buscador académico, ofimática…), no específica de OSINT | 109 |
| Red social, tienda o plataforma general, no una herramienta OSINT | 54 |
| Lista, conjunto de datos o directorio de enlaces | 44 |
| Abandonada hace años y poco usada | 36 |
| Pruebas de intrusión o ataque activo: fuera del enfoque de OsintBook | 23 |
| Búsqueda avanzada en un buscador (dork), no una herramienta: irá a una guía | 17 |
| Documentación, guía o informe, no una herramienta | 17 |
| Dirección o consulta que se escribe a mano, no una herramienta: irá a una guía | 13 |
| Ingeniería inversa o muestras de malware: fuera del enfoque de OsintBook | 11 |
| Forense de equipos o de red: fuera del enfoque de OsintBook | 8 |
| Auditoría de seguridad de la nube propia, no OSINT | 5 |
| Curso o juego de formación: puede ir como tutorial | 5 |
| Formulario para denunciar webs, no una herramienta | 2 |
| Enlace a una web de descargas de terceros (prohibido por §8) | 1 |

Los dorks, las consultas manuales y las búsquedas avanzadas de Google, X, Facebook o GitHub no tienen ficha,
pero son buen material para las guías (`/guias/`). Los cursos y juegos pueden entrar como tutoriales.

## Siguiente paso

1. Crear tareas en el tablero por categoría, empezando por las de prioridad alta, en tandas de unas 10.
   Así Álvaro y Jose se las reparten sin pisarse.
2. Hacer cada tanda con `/ficha`: comprueba otra vez que es apta, busca la documentación oficial, la prueba
   y redacta en español e inglés.
3. Repetir esta criba cada pocos meses: OSINT Framework cambia y los enlaces mueren.
