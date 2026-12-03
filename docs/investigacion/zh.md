# Chino (China continental, Taiwán, Hong Kong) — ecosistema OSINT
Fecha de la investigación: 2026-12-03 · Investigado por: subagente zh-ja-ko

## Resumen
- En China continental casi no existe el «OSINT» como comunidad de investigadores y periodistas. Lo que hay es **reconocimiento de activos** (ciberespacio, subdominios, empresas) hecho por equipos de seguridad ofensiva. Se difunde en GitHub, 先知社区 y FreeBuf, más que en blogs de OSINT.
- Los motores de mapeo de ciberespacio chinos (FOFA, ZoomEye, Quake, Hunter) son el equivalente local de Shodan/Censys. Casi todos piden cuenta, y la API suele ser de pago.
- Las herramientas de empresas se apoyan en Tianyancha, Aiqicha o Qichacha, que exigen cookie de sesión. ENScan_GO es el ejemplo más popular y avisa de que puede bloquear la cuenta. Hay que ser prudente: son datos de personas y empresas.
- Las listas «OSINT 工具集合» en chino son casi siempre traducciones o espejos de awesome-osint (por ejemplo, un espejo en Gitee). No he encontrado un directorio chino propio y activo.
- Los OSINT con enfoque investigador y de derechos están en Taiwán (Doublethink Lab, Cofacts, Taiwan FactCheck Center, g0v) y en medios de la diáspora (iyouport).
- Hay un hueco claro: casi ninguna herramienta internacional de usuarios cubre plataformas chinas (Weibo, Douyin, WeChat, Bilibili). Una guía en español de cómo investigar el internet chino sería muy diferencial.
- Hong Kong: no he encontrado fuentes OSINT locales; queda como pendiente.
- Bloqueos: Hunter (Qianxin) y Cofacts web dieron 403, FreeBuf 405, iyouport.org 526, beian.miit.gov.cn 521, findbiz.nat.gov.tw 403. No insistí.

## Webs, directorios y comunidades

### WgpSec (狼组安全团队) en GitHub
- URL: https://github.com/wgpsec
- Idioma / país: zh, China
- Tipo: comunidad / organización de herramientas
- Tráfico estimado: ~1,1 mil seguidores en GitHub (fuente: la propia página, 2026-12-03)
- Qué ofrece: cliente de FOFA (fofa_viewer, 1,8 mil estrellas), lc (mapeo de activos multinube, 651), cloudsword (630), AboutSecurity (1.982) y otros.
- Cómo lo organiza: repos fijados por proyecto, wiki propia.
- Qué hace bien: mantiene herramientas muy usadas de reconocimiento y buena documentación en chino.
- Qué le falta: no hay documentación en inglés ni en español para la mayoría.
- Estado: viva (dominio wgpsec.org verificado en GitHub; fechas de commits no vistas, sin verificar)
- Licencia y reutilización: por repo. fofa_viewer es MIT. Podemos enlazar y describir, no copiar.
- Fuentes: https://github.com/wgpsec

### 先知社区 (Xianzhi, Alibaba Cloud)
- URL: https://xz.aliyun.com
- Idioma / país: zh, China
- Tipo: comunidad / blog técnico
- Tráfico estimado: sin dato de terceros. La web dice 11.600+ artículos y 1.900+ proyectos publicados (fuente: la propia web, 2026-12-03)
- Qué ofrece: artículos de seguridad ofensiva y defensiva, programas de recompensas (众测), vídeos de formación, registro de «skills» para agentes de IA.
- Cómo lo organiza: artículos, recompensas, vídeos, eventos y comunidad.
- Qué hace bien: es la fuente más activa de técnicas de reconocimiento en China.
- Qué le falta: el OSINT en sentido amplio (personas, geolocalización) casi no aparece. Mi búsqueda de «OSINT» no devolvió artículos de allí.
- Estado: viva (publicaciones de octubre-noviembre de 2026 visibles)
- Licencia y reutilización: no declarada; la página enlaza un acuerdo de usuario que no revisé. Solo enlazar.
- Fuentes: https://xz.aliyun.com

### FreeBuf
- URL: https://www.freebuf.com
- Idioma / país: zh, China
- Tipo: blog / medio de seguridad
- Tráfico estimado: sin dato
- Qué ofrece: noticias y artículos de seguridad.
- Cómo lo organiza: sin verificar (el acceso automático dio HTTP 405).
- Qué hace bien / Qué le falta / Estado: sin verificar
- Licencia y reutilización: sin verificar; solo enlazar.
- Fuentes: https://www.freebuf.com (bloqueó el acceso automático)

### FOFA (网络空间测绘)
- URL: https://fofa.info
- Idioma / país: zh (hay versión en inglés, sin verificar), China
- Tipo: herramienta (motor de búsqueda de activos)
- Tráfico estimado: sin dato
- Qué ofrece: mapeo de ciberespacio. La página muestra menú de membresía y verificación de cuenta educativa; los planes y precios no los vi.
- Cómo lo organiza: sintaxis de consulta propia (sin verificar en esta sesión).
- Qué hace bien: cobertura de activos chinos mejor que Shodan (afirmación habitual, sin verificar).
- Qué le falta: sin dato claro de plan gratuito. No pude confirmar quién lo opera.
- Estado: viva (sitio responde)
- Licencia y reutilización: servicio comercial; solo enlazar y describir.
- Fuentes: https://fofa.info

### ZoomEye (Knownsec 知道创宇)
- URL: https://www.zoomeye.ai (zoomeye.org redirige con 301)
- Idioma / país: zh/en, China
- Tipo: herramienta (motor de búsqueda de dispositivos y servicios)
- Tráfico estimado: sin dato
- Qué ofrece: búsqueda de dispositivos, API con clave, CLI (`pip3 install zoomeyeai`), servidor MCP y OpenAPI, según la propia página.
- Cómo lo organiza: sin verificar.
- Qué hace bien: tiene API y CLI documentadas.
- Qué le falta: la página no indica plan gratuito ni operador (que sea Knownsec es dato habitual, sin verificar).
- Estado: viva (web con funciones de 2026)
- Licencia y reutilización: servicio comercial; solo enlazar.
- Fuentes: https://www.zoomeye.ai/

### Quake (360 网络空间测绘)
- URL: https://quake.360.net
- Idioma / país: zh, China
- Tipo: herramienta
- Tráfico estimado: sin dato
- Qué ofrece: solo vi el título «360网络空间测绘». El resto, sin verificar.
- Estado: viva (responde); resto sin verificar
- Licencia y reutilización: servicio comercial; solo enlazar.
- Fuentes: https://quake.360.net

### Hunter (鹰图, Qianxin)
- URL: https://hunter.qianxin.com
- Tipo: herramienta
- Estado: sin verificar (HTTP 403). Todo lo demás, sin verificar.
- Fuentes: https://hunter.qianxin.com (bloqueó el acceso automático)

### iyouport (油管 / 反脆弱 Substack)
- URL: https://iyouport.substack.com (sitio propio iyouport.org dio error 526)
- Idioma / país: zh simplificado, diáspora
- Tipo: newsletter / blog
- Tráfico estimado: sin dato
- Qué ofrece: columna OSINT con guías y resúmenes de herramientas globales. El artículo que abrí es una introducción a OSINT como fase de reconocimiento, con enfoque defensivo.
- Cómo lo organiza: serie de artículos.
- Qué hace bien: explica OSINT en chino para quien investiga temas de China.
- Qué le falta: el artículo visto repasa herramientas generales; no es específico de plataformas chinas.
- Estado: sin verificar (post visto de 2021-12-29; no vi fechas más recientes)
- Licencia y reutilización: no declarada; solo enlazar.
- Fuentes: https://iyouport.substack.com/p/40c

### Doublethink Lab
- URL: https://doublethinklab.org
- Idioma / país: en/zh, Taiwán
- Tipo: comunidad / think tank de investigación
- Tráfico estimado: sin dato
- Qué ofrece: investigaciones sobre operaciones de influencia de la RPC, China Index (china-index.io), kits contra desinformación, fight-dis.info, Tiananmen Trolls.
- Cómo lo organiza: equipos de inteligencia digital, investigación global y compromiso social.
- Qué hace bien: casos reales documentados que sirven de ejemplos de investigación con fuentes abiertas.
- Qué le falta: la web no menciona herramientas de código abierto; no se encuentra su organización en GitHub con ese nombre (404).
- Estado: viva (último hito visible: 2026-04-28)
- Licencia y reutilización: no declarada; solo enlazar y citar con fuente.
- Fuentes: https://doublethinklab.org

### Cofacts (真的假的)
- URL: https://cofacts.tw (HTTP 403 al abrirla; datos de https://github.com/cofacts)
- Idioma / país: zh-TW, Taiwán
- Tipo: herramienta / comunidad (verificación colaborativa)
- Tráfico estimado: ~101 seguidores en GitHub, 33 repos (fuente: GitHub, 2026-12-03). rumors-api: 118 estrellas.
- Qué ofrece: chatbot de LINE donde se envían mensajes sospechosos; voluntarios los verifican; informes públicos y datos abiertos (repo `opendata`).
- Cómo lo organiza: API GraphQL, sitio de rumores, bot de LINE.
- Qué hace bien: datos abiertos y código abierto (MIT en rumors-api y la mayoría de repos).
- Qué le falta: está centrada en LINE y en chino tradicional.
- Estado: viva (rumors-api con 1.736 commits; fecha del último, sin verificar)
- Licencia y reutilización: código MIT. La licencia de los datos hay que confirmarla en el repo `opendata`. Podemos enlazar.
- Fuentes: https://github.com/cofacts · https://github.com/cofacts/rumors-api

### Taiwan FactCheck Center (台灣事實查核中心)
- URL: https://tfc-taiwan.org.tw
- Idioma / país: zh-TW/en, Taiwán
- Tipo: comunidad / verificador (IFCN según su web)
- Tráfico estimado: sin dato
- Qué ofrece: informes de verificación, «viento de rumores», podcast, boletín (incluida versión en inglés), academia (TFC Academy), canal de denuncias.
- Cómo lo organiza: por informes, observatorio de temas y columnas.
- Qué hace bien: muy activa y con formación propia.
- Qué le falta: no vi guías de herramientas.
- Estado: viva (artículos del 2026-12-02)
- Licencia y reutilización: no declarada; hay página de derechos de autor sin revisar. Solo enlazar.
- Fuentes: https://tfc-taiwan.org.tw

### g0v (零時政府)
- URL: https://g0v.tw
- Idioma / país: zh-TW, Taiwán
- Tipo: comunidad de tecnología cívica
- Tráfico estimado: sin dato
- Qué ofrece: hackathons bimestrales y proyectos abiertos. Según una búsqueda (sin abrir las páginas), entre ellos hay datos de empresas de Taiwán y contratación pública.
- Cómo lo organiza: proyectos comunitarios y resumen mensual.
- Qué hace bien: ecosistema de datos abiertos que sirve para investigar empresas y política.
- Qué le falta: no aparece como proyecto de OSINT; hay que localizar qué proyectos siguen vivos.
- Estado: viva (actividad descrita, sin fechas)
- Licencia y reutilización: «licencia abierta» sin concretar; mirar proyecto por proyecto.
- Fuentes: https://g0v.tw · búsqueda sobre sus proyectos (sin verificar)

### Listas «OSINT 工具集合» y espejos
- URL: https://gitee.com/ktwu/awesome-osint (espejo del awesome-osint original, solo visto en resultados de búsqueda)
- Idioma / país: en con README en inglés, plataforma china
- Tipo: directorio (espejo)
- Qué hace bien: es accesible desde China.
- Qué le falta: no es una lista propia en chino.
- Estado: sin verificar
- Licencia y reutilización: resultados de búsqueda indican CC-BY-SA-4.0 (sin verificar).
- Fuentes: búsqueda web 2026-12-03

### Contexto: Recorded Future, «Private Eyes»
- URL: https://recordedfuture.com/private-eyes-chinas-embrace-open-source-military-intelligence
- Idioma / país: en
- Tipo: informe
- Qué ofrece: describe el ecosistema de OSINT militar chino (DataExa, Knowfar, Lanhai Changqing, Techxcope, Kantian). Publicado 2023-06-01, actualizado 2024-10-30.
- Para nosotros: es contexto y también aviso para el plan, porque hay servicios chinos de OSINT ligados a ejército y sin uso defensivo. No los listamos.
- Licencia y reutilización: solo enlazar.
- Fuentes: https://recordedfuture.com/private-eyes-chinas-embrace-open-source-military-intelligence

## Herramientas propias de este idioma o región
- **OneForAll** (enumeración de subdominios): GPL-3.0, ~10,2 mil estrellas, 1,4 mil forks, imagen Docker. https://github.com/shmilylty/OneForAll
- **fofa_viewer** (cliente de FOFA en JavaFX): MIT, 1,8 mil estrellas. https://github.com/wgpsec/fofa_viewer
- **ENScan_GO** (empresas: ICP, apps, mini-programas, cuentas de WeChat): según una búsqueda, Apache-2.0, ~4,1 mil estrellas, repo oficial `wgpsec/ENScan_GO`. Mi acceso directo al repo dio 404, así que queda sin verificar. Requiere cookie de Aiqicha/Tianyancha y avisa de riesgo para la cuenta.
- **Kunyu (风河)** (recolección de activos con ZoomEye): GPL-2.0, ~1,1 mil estrellas. https://github.com/knownsec/Kunyu
- **lc** (activos multinube, WgpSec): 651 estrellas. https://github.com/wgpsec/lc
- Registros públicos (solo visto o intentado): beian.miit.gov.cn (ICP, error 521) y findbiz.nat.gov.tw (Taiwán, 403). Sin verificar.

## Huecos que vemos para OsintBook
1. Guía de cómo investigar plataformas chinas (Weibo, Douyin, WeChat, Bilibili, Tieba) y cuáles son sus límites, que casi nadie cubre en español.
2. Comparativa FOFA / ZoomEye / Quake / Hunter frente a Shodan / Censys, con enfoque defensivo.
3. Traducción de los flujos «reconocimiento de activos» chinos (OneForAll + ENScan_GO) con aviso sobre datos personales y condiciones de cuenta.
4. Ficha de Cofacts y TFC como ejemplo de verificación colaborativa.
5. Marcar como `revisar` todo lo que use cookies de sitios de datos empresariales.

## Palabras clave y búsquedas habituales
- «OSINT 工具集合», «开源情报», «信息收集», «资产测绘» / «网络空间测绘», «子域名收集», «企业信息收集», «社工» (cuidado: «社工库» suele ser bases filtradas, `excluir`).
- Resultados con esas palabras en el buscador que usé: sobre todo espejos de listas en inglés y artículos de empresas de seguridad.

## Pendiente / sin verificar
- Hunter, FreeBuf, iyouport.org, beian.miit.gov.cn, findbiz.nat.gov.tw, Quake (solo título).
- CSDN, 知乎, 公众号 de OSINT: no los abrí.
- Hong Kong: no investigado (sin fuentes). Ideas: Registro Mercantil de HK, HKFP, AFP Fact Check HK.
- Fechas de último commit de todos los repos; licencia real de ENScan_GO.
- Nombre «Doublethink Lab» en GitHub: URL probada con 404, hay que buscar su cuenta real.
