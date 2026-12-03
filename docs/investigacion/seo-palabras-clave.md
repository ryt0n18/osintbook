# SEO y palabras clave OSINT — inglés y español (más candidatos)
Fecha de la investigación: 2026-12-03 · Investigado por: subagente seo-palabras-clave

## Cómo leer este documento (limitaciones)

- Sin cuentas de pago. **No he obtenido volúmenes de búsqueda de ninguna keyword**: Google Trends devolvió HTTP 429 (https://trends.google.com/trends/explore?q=osint) y WebSearch no muestra el bloque «People also ask» ni el autocompletado. Todo volumen o dificultad queda como `sin verificar`; las columnas de «oportunidad» son **juicio mío a partir de quién aparece en la SERP**, no datos de herramienta.
- «Quién posiciona» = dominios que devolvió el buscador de la sesión (que es US y puede diferir del resultado real en España/LatAm). Verificar a mano en Google.es / Google.com antes de decidir.
- Las listas de keywords son **hipótesis de intención** basadas en patrones habituales y en las SERP vistas; la validación con Search Console tras el lanzamiento es obligatoria.
- Cifras de tráfico de terceros (estimaciones, no medidas): osintframework.com, rango global Similarweb #60.934 en octubre 2026 (https://www.similarweb.com/website/osintframework.com/competitors); era #90.717 en enero 2026 según el fragmento de la misma página (cambió de fuente/fecha). Semrush: 478K visitas en abril (año no confirmado), 565K en marzo, 636K en febrero (https://nl.semrush.com/website/osintframework.com/overview). Tomar como orden de magnitud, `sin verificar`.

## 1. Inglés

### 1.1 Búsquedas por intención (60)

**Informativas (qué es / cómo empezar)** — volumen `sin verificar`
1. what is osint
2. osint meaning / osint definition
3. open source intelligence examples
4. is osint legal
5. is osint hacking
6. osint vs sigint / osint vs humint
7. osint cycle / osint framework methodology
8. osint for beginners
9. how to start osint
10. osint career / osint analyst salary
11. osint techniques
12. osint ethics

**Listas genéricas de herramientas**
13. best osint tools 2026
14. free osint tools
15. osint tools list
16. osint tools for beginners
17. osint tools kali linux
18. osint tools github
19. osint framework
20. open source osint tools
21. osint tools for journalists
22. osint tools for cybersecurity / threat intelligence

**Por herramienta (instalar / usar / alternativas)**
23. sherlock install windows / sherlock osint tutorial
24. maltego free alternative / maltego community edition
25. spiderfoot tutorial / spiderfoot docker
26. theharvester install / theharvester kali
27. recon-ng tutorial
28. shodan search tutorial / shodan free account limits
29. holehe osint / holehe install
30. phoneinfoga install
31. whatsmyname app
32. exiftool install windows / exiftool commands
33. amass tutorial / sublist3r alternatives
34. maigret vs sherlock
35. spiderfoot vs maltego
36. osint framework alternatives

**Por tarea**
37. reverse image search osint
38. how to reverse image search a person (riesgo ético, ver §3)
39. find email owner / email osint
40. check if my email was leaked / have i been pwned alternative
41. geolocate a photo / image geolocation osint
42. how to find location from photo exif
43. whois lookup / domain osint
44. check username across social media
45. wayback machine how to use / archive.org osint
46. verify a video or photo (journalism)
47. subdomain enumeration
48. find exposed cameras / devices with shodan (matizar: defensivo)
49. google dorks cheat sheet
50. phone number lookup osint (riesgo medio, ver §3)

**Cursos y certificaciones**
51. osint course free
52. osint certification (GOSI, Trace Labs CTF, etc.)
53. osint training for beginners
54. trace labs ctf how to join
55. tryhackme osint room / hackthebox osint

**Distribuciones y entornos**
56. trace labs osint vm download
57. csi linux osint
58. tsurugi linux osint
59. kali linux osint tools
60. osint linux distro / osint virtual machine setup

### 1.2 Quién posiciona y oportunidad (inglés)

| Grupo | Dominios vistos en la SERP | Tipo de página | Oportunidad sitio nuevo |
|---|---|---|---|
| Qué es OSINT | ibm.com, recordedfuture.com, rapid7.com, splunk.com, sentinelone.com, crowdstrike.com, sans.org, kaspersky.com (https://www.ibm.com/think/topics/osint y resultados de la búsqueda «what is OSINT») | Guía corporativa larga, glosario | **Baja**. Dominios de seguridad con autoridad enorme. Solo vale como página de apoyo/enlazado interno. |
| Listas «best osint tools 2026» | slashdot.org, sourceforge.net, cybersecuritynews.com, hackread.com, wiz.io, indicator.media, dev.to, londonlovesbusiness.com | Listas (muchas vendor-influenced) | **Baja** para el término genérico; **media** si es lista por categoría o por tarea («osint tools for X»), con criterio y datos propios (licencia, estado, mantenimiento). |
| Por herramienta: instalar/usar | github.com del proyecto, kali.org/tools/<x>, bellingcat.gitbook.io, hongkiat.com, dev.to, linuxlinks.com (búsqueda «sherlock install windows») | README, tutorial de blog, página de paquete | **Media-alta** para «<herramienta> install <SO>» en SO/versiones que el README no cubre bien (Windows, macOS, Docker). Ficha + tutorial paso a paso con capturas. |
| Alternativas / vs | alternativeto.net, capterra.com, g2.com, saashub.com, maxintel.org, ethicalhacking.ai, technicalustad.com (búsqueda «maltego free alternative») | Agregadores de reseñas y listas SEO | **Media**. Los agregadores no profundizan en OSINT de verdad; ganar con comparativa honesta (licencia, límites de la edición gratuita, plataforma). Maltego CE tiene registro y límites (https://docs.maltego.com, `sin verificar` el detalle). |
| Tarea: reverse image / geolocalización | dev.to, gijn.org, spotlight.ebu.ch, authentic8.com, osintcombine.com, blogs en github.io, tryhackme writeups (búsqueda «reverse image search osint geolocate») | Tutoriales y workflows | **Media**. Hay mucho contenido amateur; un tutorial con método, ejemplos reproducibles y límites éticos puede entrar. Evitar el ángulo «find anyone from a photo». |
| Tarea: ¿mi correo fue filtrado? | haveibeenpwned.com, nordvpn.com, avast.com, proton.me, f-secure.com (búsqueda «check if my email was leaked») | Herramienta online + blogs de VPN/antivirus | **Baja**. Es producto, no contenido. Solo aprovechar como ficha «HIBP» y guía «qué hacer si aparece», enlazando a la herramienta oficial. |
| Cursos y certificaciones | tryhackme.com, hackthebox.com, udemy.com, sans.org, tracelabs.org (no comprobados todos; `sin verificar`) | Páginas de curso/plataformas | **Baja** como curso; **media** como «ruta de aprendizaje gratuita» curada (recursos con enlace y licencia). |
| Distribuciones (Trace Labs, Tsurugi, CSI, Kali) | github.com/tracelabs, fossbytes.com, hackmag.com, specialeurasia.com, hackers-arise.com, wikis de GitHub (búsqueda del VM Trace Labs) | Reseñas, wikis, repos | **Media-alta**. Pocas comparativas buenas; las que hay son reseñas sueltas o antiguas. Ficha por distro + comparativa + «cómo instalar en VirtualBox». |

### 1.3 Observaciones de SERP en inglés
- El Trace Labs VM se basa en Kali; versión de diciembre 2025 reseñada en https://www.specialeurasia.com/2025/12/23/trace-labs-osint-virtual-machine/. Una comparación directa con CSI Linux no apareció (hueco).
- Mucha de la competencia en listas es de marca (Wiz, Recorded Future, Hackread) y se nota promocional: un criterio editorial independiente es diferenciador.

## 2. Español

### 2.1 Búsquedas por intención (60)

**Informativas**
1. qué es osint
2. osint significado / osint qué significa
3. inteligencia de fuentes abiertas
4. osint ejemplos
5. es legal el osint
6. osint es hacking
7. osint desde cero / cómo empezar en osint
8. osint ciberseguridad
9. osint periodismo / periodismo de investigación osint
10. fases del ciclo de inteligencia osint
11. osint vs humint / sigint
12. diferencia entre osint y ciberinteligencia

**Listas de herramientas**
13. mejores herramientas osint 2026
14. herramientas osint gratis
15. herramientas osint kali linux
16. herramientas osint para principiantes
17. listado de herramientas osint
18. osint framework en español
19. herramientas osint periodistas
20. herramientas osint ciberseguridad

**Por herramienta**
21. sherlock osint cómo usar / instalar sherlock en windows
22. maltego tutorial español / maltego alternativa gratis
23. theharvester cómo usar
24. spiderfoot tutorial español
25. recon-ng tutorial
26. shodan cómo usar / shodan tutorial
27. exiftool cómo usar metadatos
28. holehe / phoneinfoga cómo usar
29. whatsmyname
30. google dorks lista / google hacking
31. maigret osint
32. foca metadatos (herramienta histórica; `sin verificar` estado)

**Por tarea**
33. búsqueda inversa de imágenes
34. cómo saber si mi correo ha sido filtrado
35. cómo saber si me han hackeado el correo
36. geolocalizar una foto / geolocalizar imagen osint
37. cómo ver los metadatos de una foto
38. whois consulta dominio / quién es el dueño de un dominio
39. buscar nombre de usuario en redes sociales
40. wayback machine cómo usar / ver una web antigua
41. verificar una imagen o vídeo falso
42. comprobar si un número de teléfono es spam (riesgo medio, ver §3)
43. buscar perfil por correo (riesgo medio)
44. cómo saber si una web es fiable / estafa
45. ver historial de una web
46. consulta de dominios .es / registros públicos (BORME, catastro: matizar legalidad y datos personales)

**Cursos y certificaciones**
47. curso osint gratis
48. curso osint online / curso osint certificado
49. máster osint / ciberinteligencia
50. certificación osint
51. osint ctf / retos osint
52. libros osint en español
53. canales de youtube osint en español

**Distribuciones**
54. trace labs osint vm
55. tsurugi linux osint
56. csi linux
57. kali linux osint herramientas
58. máquina virtual osint
59. instalar kali linux en virtualbox
60. mejor distro linux para osint

### 2.2 Quién posiciona y oportunidad (español)

| Grupo | Dominios vistos | Tipo de página | Oportunidad sitio nuevo |
|---|---|---|---|
| Qué es OSINT | welivesecurity.com/es, maldita.es, incibe.es, trendmicro.com/es_es, blogthinkbig.com, crowdstrike.com/es-es, huntress.com/es, sentinelone.com/es (búsqueda «herramientas osint qué es osint…») | Guía divulgativa/corporativa | **Baja-media**. Hay autoridad (INCIBE, ESET, Maldita), pero muchos son traducciones corporativas. Entrada posible con definición + ética + enlaces, sin competir de cabeza al inicio. |
| Listas de herramientas | wiz.io/es-es, unite.ai/es, recordedfuture.com/es, geekflare.com/es, keepcoding.io, mundobytes.com, penligent.ai (búsqueda «mejores herramientas osint 2026») | Listas, muchas traducidas | **Media-alta**. Contenido a menudo traducido/automático; una lista curada en español nativo, con ficha por herramienta, es el hueco más claro. |
| Por herramienta | sin SERP propia comprobada; presumiblemente blogs técnicos y GitHub (`sin verificar`) | Tutoriales | **Alta** para «cómo usar/instalar <herramienta>» en español (poca competencia real a verificar con búsqueda manual). |
| Correo filtrado | proton.me/es-es, xatakamovil.com, genbeta.com, ionos.com/es-us, nordvpn.com/es, surfshark.com/es, preyproject.com, internxt.com (búsqueda «cómo saber si mi correo ha sido filtrado») | Blogs de VPN/medios tech | **Baja** (producto y medios con autoridad). Útil solo como guía defensiva enlazando HIBP/Firefox Monitor. |
| Cursos | alison.com/es, openwebinars.net, aprendemas.com, udemy.com, ucm.es (máster), cloud.google.com/learn/security/mandiant-academy-courses (búsqueda «curso osint gratis…») | Páginas de curso de pago/freemium | **Baja** como curso. **Media-alta** como lista de recursos gratis en español con valoración. |
| Geolocalización / inversa | platzi.com, publish.obsidian.md (notas), es.scribd.com (listas) (búsqueda mixta) | Cursos, apuntes | **Media-alta**. Casi sin tutoriales buenos en español; ángulo periodístico/verificación. |
| Distribuciones | sin SERP propia comprobada (`sin verificar`) | Reseñas | **Alta** probable: casi todo está en inglés; ficha + «instalar en VirtualBox» en español. |

## 3. Siguientes candidatos (breve)

Las búsquedas multi-idioma que probé son parciales; cada idioma necesita su propia SERP real antes de decidir.

- **Portugués (BR sobre todo)**: aparecen hackerdna.com/pt-br, wiz.io/pt-br, welivesecurity.com/pt, unite.ai/pt, tabnews.com.br, hotmart (curso de pago). Hay un proyecto abierto con 1.300+ herramientas en 53 categorías (https://www.tabnews.com.br/JuanMathewsRebelloSantos/plataforma-de-investigacao-com-mais-de-1300-ferramentas-em-mais-de-30-idiomas-osint-brasil). Keywords tipo: «o que é osint», «ferramentas osint gratuitas», «osint curso». Oportunidad: media-alta (se parece al español; mercado grande, `sin verificar`).
- **Francés**: hackerdna.com/fr, guardia.school (guía «OSINT gratuit… 2026»), recordedfuture/fr. Keywords: «outils osint gratuits», «qu'est-ce que l'osint», «formation osint». Oportunidad media; ya hay comunidad (osintfr.com aparece como competidor de osintframework en Similarweb).
- **Alemán**: recordedfuture.com/de, geekflare.com/de, computerwoche.de, korben.info/de, medium (OSINTgeek). Keywords: «OSINT Tools kostenlos», «Was ist OSINT», «OSINT Anleitung». Oportunidad media-alta (poco contenido nativo visto).
- **Italiano**: agendadigitale.eu («OSINT dieci strumenti gratuiti»). Keywords: «strumenti OSINT gratuiti», «cos'è OSINT». Oportunidad media.
- **Ruso**: la búsqueda no devolvió resultados en ruso (probablemente por la limitación US del buscador). Sin datos; no recomendar sin SERP real de Yandex/Google.ru (`sin verificar`). Ojo: la oferta rusa suele mezclar servicios de «пробив»/doxing, que habría que excluir.

## 4. Búsquedas con riesgo ético y cómo tratarlas

Marco de Google: retira de la Búsqueda doxing, datos de contacto, números de documentos y credenciales (https://support.google.com/websearch/answer/9673730). Las políticas de spam penalizan contenido masivo sin valor (https://developers.google.com/search/docs/essentials/spam-policies). Una web OSINT que facilite doxing atrae reportes y mala reputación; por tanto, regla: **tratar la tarea, nunca a una persona concreta**.

| Búsqueda | Riesgo | Tratamiento |
|---|---|---|
| «buscar dónde vive alguien», «find someone's address» | Alto (acoso) | **No posicionar para ellas.** Alternativa: página «cómo protegerte de que encuentren tu dirección» (data brokers, opt-out, Results about you). |
| «espiar whatsapp», «spy on partner phone» | Alto (stalkerware) | **Excluir.** Si se menciona, solo en artículo defensivo «cómo detectar stalkerware». |
| «find anyone from a photo», «reconocimiento facial buscar persona» | Alto | Excluir las herramientas de reconocimiento facial sobre personas. Tutorial solo de reverse image search para verificar imágenes/contenido (periodismo). |
| «phone number lookup», «buscar perfil por correo/teléfono» | Medio | Solo versión defensiva («qué datos tuyos aparecen») y herramientas con avisos. No listar buscadores de personas ni servicios de pago de datos personales. |
| «holehe», «phoneinfoga», «sherlock» | Medio (dual) | Aceptar con ficha y sección de uso legítimo/GDPR; ejemplos sobre cuentas propias o ficticias. |
| «check if my email was leaked» | Bajo | Defensiva por diseño: HIBP, Firefox Monitor. **No** enlazar a bases filtradas descargables. |
| «whois», «subdominios», «shodan» | Bajo-medio | Ejemplos sobre dominios propios o de laboratorio; avisar de que escanear activo sin permiso es ilegal. |
| «osint is legal?» | Bajo | Contenido propio con matices GDPR/LOPDGDD (revisar con fuente jurídica; `sin verificar`). |

Medidas de sitio: página visible de política ética; aviso en las fichas duales; no indexar páginas cuyo único propósito sea una consulta sobre personas; no usar datos reales de terceros en capturas.

## 5. Long tail con más potencial

Patrones de URL/página repetibles (plantilla con contenido propio, no generada sin revisión: ver el riesgo de «scaled content abuse» en §6):

1. `/<herramienta>/instalar/<sistema>` — «sherlock install windows», «instalar sherlock en windows». Alta, especialmente en español y en SO minoritarios.
2. `/<herramienta>/alternativas` — «maltego free alternative», «alternativas a shodan».
3. `/comparar/<a>-vs-<b>` — «maigret vs sherlock», «spiderfoot vs maltego».
4. `/como/<tarea>` — «how to reverse image search osint», «cómo geolocalizar una foto».
5. `/<herramienta>/errores/<error>` — soluciones a fallos de instalación (pip, Python en PATH, rate limits). Sacado de lo que aparece en tutoriales (Python en PATH en Windows, falsos negativos por límite de tasa en Sherlock; https://hongkiat.com y README de Sherlock, `sin verificar` al detalle).
6. `/lista/<categoría>` — «osint tools for journalists», «free osint tools for domains».
7. `/distros/<distro>/instalar-virtualbox` — Trace Labs, Tsurugi, CSI Linux, Kali.
8. `/ruta-aprendizaje/<perfil>` — periodista, estudiante de ciberseguridad.
9. `/glosario/<término>` — OSINT, SOCMINT, GEOINT, pivoting, dork.
10. `/defensa/<amenaza>` — «cómo borrarte de data brokers», «detectar stalkerware».

Prioridad: 1, 7 y 4 (menos competencia de calidad, intención clara), después 2 y 3.

## 6. Recomendaciones de SEO técnico

**Datos estructurados (estado comprobado hoy):**
- **FAQ rich results: eliminados.** Google dejó de mostrarlos el 7 mayo 2026 y retiró la documentación el 15 junio 2026 (https://developers.google.com/search/docs/appearance/structured-data/faqpage). Antes (agosto 2023) ya se limitaron a webs gubernamentales y de salud (https://developers.google.com/search/blog/2023/08/howto-faq-changes). Recomendación: **no invertir en FAQPage**; se puede mantener una sección de preguntas visible por utilidad, sin esperar resultado enriquecido.
- **HowTo rich results: deprecados** (dejaron de verse en escritorio el 13 sept 2023; soporte en Search Console retirado). El marcado no daña pero no tiene efecto visible en Google (misma fuente). Recomendación: **no depender de HowTo**; estructurar los pasos con HTML claro (`<ol>`, encabezados, bloques `<pre>` para comandos). Puede añadirse como marcado semántico para otros consumidores (`sin verificar` su utilidad).
- **BreadcrumbList: sigue en la galería** (https://developers.google.com/search/docs/appearance/structured-data/search-gallery). Implementar sí.
- **SoftwareApplication: sigue en la galería**, pero exige `name`, `offers.price` (0 si es gratis) y `aggregateRating` **o** `review` (https://developers.google.com/search/docs/appearance/structured-data/software-app). Como no tendremos reseñas de usuarios reales, el rich result probablemente no sea elegible; marcar con valoraciones inventadas va contra las directrices. Usarlo con cautela: sin rating no hay rich result, pero sirve de metadato (`applicationCategory`, `operatingSystem`).
- **Article/TechArticle** con autor y fecha de actualización: útil para tutoriales.
- Validar con el Rich Results Test y comprobar de nuevo antes del lanzamiento: la documentación cambia deprisa.

**hreflang** (https://developers.google.com/search/docs/specialty/international/localized-versions):
- Elegir un solo método (recomendado: sitemap XML, o `<link>` en el head) y no mezclarlos.
- Cada versión debe listarse a sí misma y a todas las demás; los enlaces deben ser recíprocos y con URL completas (https).
- `x-default` para la página selectora o inglés.
- Códigos ISO válidos (`en`, `es`, `pt`, `pt-BR`…); `es-419` no se reconoce. Google no usa hreflang ni `lang` para detectar el idioma: el contenido debe estar realmente traducido (no mezclar idiomas en una página).
- URLs por idioma en subcarpeta (`/en/`, `/es/`), una sola autoridad de dominio. Traducir los slugs también.

**Contenido útil / E-E-A-T para dos estudiantes** (https://developers.google.com/search/docs/fundamentals/creating-helpful-content):
- Mostrar el «quién»: página «Sobre nosotros» con nombres reales y byline por artículo, enlazado a perfiles verificables; nada de personas falsas.
- Mostrar el «cómo»: indicar que cada tutorial se ha probado (versión, SO, fecha) con capturas y salida real. La experiencia de primera mano (haber instalado la herramienta) es el diferenciador frente a listas de marca.
- Declarar el uso de IA donde proceda y revisar a mano todo; la producción masiva de páginas con poca revisión es señal de baja calidad y cae en las políticas de contenido a escala (https://developers.google.com/search/docs/essentials/spam-policies). Las plantillas de §5 deben llevar contenido único (pasos probados, errores reales).
- La confianza pesa más para temas sensibles: política ética, aviso legal, fecha de «última revisión», enlace al repositorio y a fuentes oficiales. Citar README/licencia de cada herramienta.
- Técnico básico: HTTPS, páginas rápidas y estáticas, sitemap por idioma, enlazado interno (ficha herramienta ↔ tutorial ↔ comparativa ↔ categoría), títulos con el patrón de la keyword, datos de «actualizado el» reales.
- Estrategia: empezar por un nicho estrecho (instalación por plataforma + distribuciones) y ampliar; competir en «best osint tools» no es realista los primeros meses.

## Pendiente / sin verificar
- Todos los volúmenes y dificultades de keyword (Trends bloqueado por 429; sin PAA ni autocompletado).
- SERP real de España/LatAm, Brasil, Alemania, Francia, Italia y Rusia (el buscador es US).
- Dominios de cursos/certificaciones en inglés (tryhackme, hackthebox, sans, tracelabs) citados de memoria como candidatos: comprobar.
- Límites exactos de Maltego CE y legalidad GDPR/LOPDGDD de ciertos usos.
- Revisar de nuevo las páginas de datos estructurados de Google antes de publicar.
