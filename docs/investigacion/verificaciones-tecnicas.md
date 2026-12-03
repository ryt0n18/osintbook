# Verificaciones técnicas, legales y de monetización — OsintBook
Fecha: 2026-12-03 · Investigado por: subagente general-purpose

Convención: la conclusión va primero. `sin verificar` = no confirmado en fuente oficial en esta sesión. Esto NO es asesoramiento jurídico: antes de publicar, que lo revise alguien con criterio legal (o al menos contrastar con la AEPD).

---

## 1. AdSense

**Conclusión:** AdSense es viable solo con un adulto como titular (un menor de 18 no puede ser titular), con dominio propio (no subdominio), con contenido amplio y original, y con una CMP certificada por Google si hay tráfico del EEE/UK/Suiza (en tu caso, casi seguro). Una web OSINT educativa/defensiva encaja, pero conviene evitar pasos de «cómo acceder sin autorización» y todo lo que huela a stalkerware.

**(a) Elegibilidad**
- Edad: mínimo 18. Si eres menor, un padre/tutor puede darse de alta con su propia cuenta de Google y los pagos van a ese adulto. Es decir: la cuenta tiene que ser de un padre/tutor. https://support.google.com/adsense/answer/9724
- Contenido: original y de calidad, que atraiga audiencia, y cumplir las políticas. Necesitas acceso al HTML para pegar el código. No hay mínimo de páginas ni de tráfico publicado por Google (una guía de terceros lo confirma; la oficial no dice cifra). https://support.google.com/adsense/answer/9724
- Dominio/subdominio: AdSense solo deja añadir como «sitio» un dominio (website.com). Los subdominios de un dominio ya existente ya no se gestionan por separado; solo se aceptan subdominios de plataformas de la Public Suffix List (p. ej. appspot.com) o de socios (blogspot). Un `*.pages.dev` está en la PSL, pero `sin verificar` que AdSense lo apruebe; lo prudente es dominio propio. https://support.google.com/adsense/answer/12170421

**(b) Políticas relevantes** (política de «Enabling dishonest behavior»): https://support.google.com/publisherpolicies/answer/10436828
- Prohibido: contenido que promueva «cualquier forma de hacking o cracking»; dar instrucciones, equipo o software para manipular dispositivos/servidores/webs o acceder sin autorización; spyware que permita monitorizar mensajes, llamadas o navegación de otra persona (incluida vigilancia de pareja); GPS o cámaras «para espiar»; saltarse DRM.
- Excepciones: servicios de detective privado y productos para que los padres controlen a sus hijos menores.
- Encaje de OsintBook: fuentes abiertas, verificación, defensa, privacidad. Riesgo: fichas de herramientas que localicen personas o saquen datos privados, o tutoriales de intrusión. Sugerencia: aviso ético por ficha, nada de bases filtradas, y evitar vocabulario «hackear/espiar». Google no publica una lista de herramientas permitidas; el revisor decide por página (`sin verificar` cómo trata «OSINT» concretamente).
- El resto de políticas (clics inválidos, no pedir clics, etc.): https://support.google.com/adsense/answer/48182 (parcial).

**(c) «Contenido de poco valor»**
- La política dice que no se sirven anuncios en pantallas «sin contenido del editor o con contenido de poco valor», en construcción, o con más anuncios que contenido; el contenido copiado exige aportar valor propio (comentario, curación). https://support.google.com/adsense/answer/10502938
- Google recomienda: texto suficiente en cada página (no solo imágenes/plantillas), sitio terminado, contenido original y relevante, y releer las políticas antes de volver a solicitar. https://blog.google/products/adsense/how-to-address-insufficient-content/
- Consejos de terceros (no oficiales, `sin verificar`): pocas páginas buenas mejor que muchas finas; páginas de Acerca de/Contacto/Privacidad; que la web esté indexada. Riesgo propio de OsintBook: fichas autogeneradas con la misma plantilla = «thin content». Añadir ejemplos, tutoriales y comparativas propias.

**(d) CMP y consentimiento**
- Obligatorio desde el 16-01-2024 (EEE y UK) y 31-07-2024 (Suiza) usar una CMP certificada por Google integrada con el TCF de IAB para servir anuncios personalizados. Sin ella no se pueden servir anuncios personalizados. https://support.google.com/adsense/answer/13554020 ; https://support.google.com/adsense/answer/13554116
- TCF v2.3: fecha límite de IAB 28-02-2026; las cadenas v2.3 son obligatorias desde el 01-03-2026. Si usas la CMP de Google, no hay que hacer nada. Hay que incluir «Google Advertising Products» (ID 755). https://support.google.com/admanager/answer/9999955 (vista vía búsqueda; contrastar).
- CMP de Google («Privacy & messaging», dentro de AdSense): certificada, incluye mensajes europeos y de estados de EE. UU. Que sea gratis: la ayuda no lo dice explícitamente en lo que leí → `sin verificar` (en la práctica se incluye en la cuenta sin cargo, pero compruébalo en la interfaz). Google no audita el cumplimiento legal: la responsabilidad es del editor.
- Certificadas listadas (lista actualizada semanalmente): Cookiebot, Didomi, Osano, Usercentrics, Complianz, CookieYes, iubenda. Quantcast no aparece en esa lista. Planes gratuitos de terceros: `sin verificar` (revisar límites de cada uno). https://support.google.com/adsense/answer/13554116
- Recomendación: usar Privacy & messaging (gratis, integrada, sin script extra de terceros) y diseñar aparte que la analítica no necesite banner.

**(e) ads.txt:** no es obligatorio pero muy recomendable; archivo `ads.txt` en la raíz con la línea `google.com, pub-XXXXXXXX, DIRECT, f08c47fec0942fa0`. En Astro: `public/ads.txt`. https://support.google.com/adsense/answer/12171612

---

## 2. Alternativas de anuncios

**Conclusión:** EthicalAds y Carbon encajan con público técnico, pero ninguno acepta una web nueva sin tráfico: EthicalAds pide 50 000 páginas vistas/mes y Carbon 10 000. No son opción para el lanzamiento; sí para después.

- **EthicalAds**: «sitios para desarrolladores con 50k+ páginas vistas al mes»; por debajo, «Not a fit yet». Temas: ciencia de datos/ML, backend, frontend, **seguridad y privacidad**, DevOps. Sin rastreo (segmentación por contenido, presentado como «sin banner de cookies»; no se pronuncian sobre obligaciones del editor). Pago mínimo 50 USD; unos 2,50 USD de CPM (orientativo, su web). https://www.ethicalads.io/publishers/
- **Carbon Ads**: desde 10 000 páginas vistas/mes, selección manual (respuesta en 7 días laborables), temática: lectores que construyen cosas (desarrolladores, diseñadores), docs/herramientas/tutoriales mantenidos. Solo Carbon en la página (sin otras redes). Ofrece versión «sin tracking»; requisitos de cookies: no declarados. https://www.carbonads.net/join
- Nota: Carbon exige exclusividad → incompatible con AdSense a la vez.

---

## 3. Legal España/UE (no es asesoramiento jurídico)

**Conclusión:** Con anuncios (actividad económica) la web entra en la LSSI y necesita aviso legal con los datos del titular. Con un titular menor, lo práctico es que el titular figure como un adulto (padre/tutor) o una asociación/autónomo. Hace falta política de privacidad (RGPD) y, si hay cookies no exentas, banner con «Rechazar» tan visible como «Aceptar». Una analítica sin cookies evita el banner de la LSSI pero no elimina la obligación de informar en la política de privacidad.

- **LSSI-CE art. 10**: nombre o denominación, domicilio (o establecimiento en España), correo u otro medio directo, NIF, datos de registro mercantil/autorizaciones si aplican, y precios claros si hay venta. Debe estar accesible de forma permanente, fácil, directa y gratuita. https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758
- Ámbito: la ley se aplica a servicios de la sociedad de la información prestados con ánimo económico para el prestador (según su exposición de motivos); si la web no tuviera ninguna actividad económica podría quedar fuera, pero con anuncios no. Si queda dudoso, la AEPD/Red.es y un abogado. `sin verificar` literalmente el anexo de definiciones (no lo leí entero).
- **Titular menor**: la LSSI no fija una edad mínima para ser prestador, pero NIF, domicilio y capacidad contractual/fiscal sí importan: un menor de 18 no puede firmar el contrato de AdSense ni, en general, actuar como empresario sin autorización de sus padres. `sin verificar` el detalle civil/fiscal; consulta. Lo cierto, en AdSense: cuenta del padre/tutor (ver punto 1).
- **RGPD y LOPDGDD**: política de privacidad con responsable, finalidades, base jurídica, destinatarios (Cloudflare, Google), derechos y contacto. El consentimiento propio de un menor solo vale desde los 14 años (LOPDGDD art. 7): https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673 . Esto afecta a usuarios, no al titular.
- **Cookies (art. 22.2 LSSI)**: guía AEPD sobre cookies, versión de julio de 2023 (en vigor desde 11-01-2024): botón «Rechazar» al mismo nivel que «Aceptar», sin dificultar el rechazo. Hay además una guía específica de herramientas de medición de audiencia (11-01-2024), que fija condiciones de exención (vida de cookie ≤13 meses, datos ≤25 meses) y en la que algunas cookies analíticas no están exentas. Fuentes (vistas a través de resultados de búsqueda, no leí los PDF): https://www.aepd.es/es/prensa-y-comunicacion/notas-de-prensa/aepd-actualiza-guia-cookies-para-adaptarla-a-nuevas-directrices-cepd ; https://www.aepd.es/guias/guia-cookies-analiticas-externas.pdf . La publicidad de AdSense en EEE implica cookies/identificadores no exentos → banner obligatorio con CMP.
- **Analítica sin cookies**: Plausible declara «no cookies, no persistent identifiers», sin IP/User-Agent crudos, y dice que no requiere banner: https://plausible.io/data-policy (es declaración del proveedor; la AEPD no ha «certificado» ninguna herramienta, `sin verificar`). Cloudflare Web Analytics se describe como gratuita y «privacy-first», sin datos personales; no mencionan cookies ni consentimiento: https://developers.cloudflare.com/web-analytics/about/ . Umami: `sin verificar` (no consultado). Práctica prudente: analítica sin cookies + mencionarla en la política de privacidad.
- **Riesgos legales OSINT**: el art. 197 CP castiga descubrir/revelar secretos o datos personales sin consentimiento; 197 bis, el acceso ilegal a sistemas; el **197 ter** castiga producir/facilitar a terceros programas concebidos o adaptados principalmente para cometer esos delitos o contraseñas/códigos de acceso (descripción obtenida de bibliografía académica en la búsqueda, no del BOE; la consulta directa al BOE no devolvió el texto del artículo → `sin verificar` redacción vigente y penas). Reducción de riesgo: documentar herramientas de uso legítimo, no alojar binarios ni bases de datos, no publicar datos de personas concretas, aviso legal-ético, y política de retirada. Derecho de supresión («derecho al olvido»): atender solicitudes si publicas ejemplos con datos personales; usa casos ficticios o públicos y anonimizados. Fuente RGPD art. 17: `sin verificar` en esta sesión.

---

## 4. Hosting

**Conclusión:** Cloudflare Pages sigue existiendo, pero Cloudflare presenta Workers con static assets como la vía con más funciones; para un proyecto nuevo, usar Workers (static assets) es lo coherente. Nada de esto limita el tráfico de una web estática. Para anuncios: Cloudflare, GitHub Pages (a verificar con cuidado) y Netlify son más seguros que Vercel Hobby.

- **Pages vs Workers**: la guía de migración dice que migrar «suele ser sencillo» y que Workers tiene un conjunto de funciones más amplio (despliegues graduales, plugin de Vite, logs, cron, etc.). No pone en la página que Pages esté obsoleto (no hay aviso de deprecación en lo que leí). Workers no tiene: dominios con nameservers fuera de Cloudflare. Peticiones de assets estáticos gratis en ambos. https://developers.cloudflare.com/workers/static-assets/migration-guides/migrate-from-pages/
- **Límites plan gratis**: Pages: 500 builds/mes, 20 000 archivos por sitio, 25 MiB por archivo. https://developers.cloudflare.com/pages/platform/limits/ . Workers (static assets): 20 000 archivos por versión, 25 MiB por archivo. https://developers.cloudflare.com/workers/platform/limits/ . Workers Builds gratis: 3 000 minutos/mes, 1 build concurrente, 20 min de timeout. https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/
  - Ojo: un sitio con muchas fichas × 2 idiomas × archivos de Pagefind puede acercarse a 20 000 archivos; vigilarlo.
- **Cloudflare Registrar**: precios «a coste» sin recargo, más de 430 TLD incluyendo .com, .net, .org, .ai, .app, .dev; transferencia posible; dominios bloqueados por defecto. Requisitos: los de ICANN/acuerdo de registro, sin más detalle en la página. .io: no aparece; no lo asumas. https://www.cloudflare.com/products/registrar/ . Precios aprox. (terceros, discrepan, `sin verificar`; ver precio real en el panel): .com ≈ 10-11 USD/año, .org ≈ 10-12, .dev ≈ 12-14. Fuente de contraste: https://www.cloudflare.com/pg-registrar-domain-registration-dev/ (sin cifra).
- **GitHub Pages**: no está pensado para alojar gratis «tu negocio online»/comercio; la página de límites no menciona la publicidad; hay límites blandos de 1 GB de sitio y 100 GB/mes de ancho de banda. Una web con anuncios es zona gris → `sin verificar` interpretación; mejor no depender. https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
- **Netlify**: los términos de uso públicos no mencionan restricción de uso comercial/anuncios en el plan gratis (remite a acuerdos que no leí) y el plan gratis es por créditos (300 créditos, 20 créditos/GB de ancho de banda). https://www.netlify.com/legal/terms-of-use/ ; https://www.netlify.com/pricing/
- **Vercel Hobby**: los términos dicen que solo se usa «para uso personal o no comercial». No definen «comercial» ni citan los anuncios; con AdSense lo prudente es considerarlo prohibido y usar otro host (o Pro, de pago). https://vercel.com/legal/terms (sección 4)

---

## 5. GitHub

**Conclusión:** En GitHub Free con cuenta personal, la protección de ramas y los rulesets NO sirven en repos privados (sí en públicos). Los colaboradores sí. Con repo público tienes protección de rama gratis y Actions ilimitado; con privado, unos 2 000 min/mes. Recomiendo repo público.

- **Planes**: GitHub Free permite colaboradores ilimitados en repos privados «con un conjunto limitado de funciones»; las ramas protegidas figuran como herramienta avanzada de repos privados en Pro. Rulesets: la documentación los liga a Team y Enterprise. Para repos públicos en Free, la regla de rama protegida es conocida pero la página que leí no lo afirma literalmente → `sin verificar` de forma textual; pruébalo en Settings. https://docs.github.com/en/get-started/learning-about-github/githubs-plans ; https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets ; https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches
- **Actions**: privados en Free: 12 USD/mes de cómputo (≈2 000 min en runner Linux 2 núcleos a 0,006 USD/min). Públicos con runners estándar: gratis. Almacenamiento: 500 MB artefactos, 10 GB caché por repo. https://docs.github.com/en/billing/managing-billing-for-your-products/managing-billing-for-github-actions/about-billing-for-github-actions
- **GitHub Projects**: `sin verificar` en documentación oficial en esta sesión que sea gratis (la página consultada no lo dice; límite de 50 campos). Es de uso gratuito en la práctica, pero compruébalo.
- **Repo público (pros/contras)**: Pros: Actions gratis, protección de rama, credibilidad, contribuciones, issues públicos. Contras: copia el contenido cualquiera (inevitable también al publicar la web, que es pública); riesgo de que un clon con anuncios te compita, algo que una licencia solo frena en parte. Si te preocupa, repo privado + web pública no da protección real al contenido y pierdes reglas de rama.
- **Licencias (recomendación, no asesoramiento)**: código MIT; contenido CC BY-SA 4.0 si quieres comunidad y difusión (obliga a atribuir y a compartir igual, lo que desanima clones sin crédito pero no los impide) o «todos los derechos reservados» si priorizas exclusividad comercial (menos aportaciones). Si hay colaboradores externos, mejor CC BY-SA para que puedan aportar. Como no se cita fuente oficial para estas licencias aquí, `sin verificar` las condiciones exactas: https://creativecommons.org/licenses/by-sa/4.0/ .

---

## 6. Stack (versiones consultadas en el registro npm el 2026-12-03)

**Conclusión:** Todo el stack existe y está mantenido. La sorpresa: Astro ya va por la 7.x (no la 5/6 que probablemente asumías); la documentación de content collections sigue con Content Layer + `glob()` + Zod. Fija versiones y lee la guía de actualización v7.

- **Astro 7.4.14** (publicada 2026-12-01, MIT). https://registry.npmjs.org/astro/latest
- **Content collections**: siguen con Content Layer (loaders `glob()`/`file()`), config en `src/content.config.ts`, `defineCollection`, y `z` de `astro/zod` que reexporta Zod 4. Hay además colecciones «live» (`src/live.config.ts`). https://docs.astro.build/en/guides/content-collections/ . La documentación no detalla cambios 5→6→7; mira las guías de actualización de la barra lateral.
- **`astro:i18n`**: `locales`, `defaultLocale`, `routing.prefixDefaultLocale` (por defecto false), `fallback` con `fallbackType` redirect/rewrite, helpers `getRelativeLocaleUrl()` etc., `routing: "manual"`. Rutas por idioma soportadas. https://docs.astro.build/en/guides/internationalization/
- **Pagefind 1.6.0** (2026-11-01, MIT). Multilingüe: construye un índice por cada valor de `lang` en `<html>` y carga el que corresponde a la página; ~50 idiomas con soporte explícito (traducción de UI y stemming); cualquier otro funciona sin stemming. https://pagefind.app/docs/multilingual/ ; https://registry.npmjs.org/pagefind/latest
- **lychee (acción)**: `lycheeverse/lychee-action@v2`; licencia Apache-2.0/MIT. Fecha del último lanzamiento: `sin verificar`. https://github.com/lycheeverse/lychee-action
- **Lighthouse CI**: `@lhci/cli` 0.16.1 (2026-11-11, Apache-2.0); acción `treosh/lighthouse-ci-action@v12` (MIT; audita con Lighthouse 12.6 según su README; que sea la última versión: `sin verificar`). https://registry.npmjs.org/@lhci/cli/latest ; https://github.com/treosh/lighthouse-ci-action
- **Imágenes OG en build**: `astro-og-canvas` 0.13.3 (2026-11-02, MIT; basada en CanvasKit; fuentes/Unicode: `sin verificar`) y `satori` 0.64.3 (2026-12-01, licencia MPL-2.0 — copyleft a nivel de archivo, no afecta a tu código; HTML/CSS a SVG, luego hace falta resvg/sharp para PNG: `sin verificar` en esta sesión). https://github.com/delucis/astro-og-canvas ; https://registry.npmjs.org/satori/latest
- **Fuentes (todas OFL en el repositorio google/fonts, metadatos comprobados)**: Press Start 2P, Silkscreen, Pixelify Sans, VT323; monoespaciadas legibles: **JetBrains Mono** y **IBM Plex Mono**, ambas OFL. Cada carpeta incluye `OFL.txt`. OFL permite uso y empaquetado en web (`@font-face` propio); no vender la fuente sola. Ejemplo: https://github.com/google/fonts/tree/main/ofl/pressstart2p . Aviso: las fuentes pixel suelen carecer de buena cobertura de acentos/Unicode; probar «ñ, á, ¿» en cada una (`sin verificar`). Usar para títulos, no para cuerpo de texto.

---

## Resumen corto
1. AdSense: titular ≥18 (cuenta de padre/tutor), dominio propio (subdominio no), contenido original y amplio; CMP certificada obligatoria en EEE/UK/CH; `ads.txt` recomendado, no obligatorio.
2. Política de Google prohíbe hacking/cracking, acceso no autorizado y stalkerware; excepción para detectives y control parental. OSINT educativo encaja si evitas «cómo entrar» y herramientas de acoso.
3. EthicalAds (50k págs/mes) y Carbon (10k págs/mes, exclusiva) no valen al principio.
4. Legal: con anuncios, aviso legal LSSI con datos del titular (adulto); política de privacidad; banner con «Rechazar» si hay cookies no exentas. Analítica sin cookies (Plausible, CF Web Analytics) la evita pero se declara. 197 ter CP sin verificar en BOE.
5. Hosting: Cloudflare Workers con static assets es lo que Cloudflare presenta como camino futuro; Pages sigue; límite 20 000 archivos y 25 MiB; Workers Builds 3 000 min/mes. Vercel Hobby = no comercial, evitar con anuncios.
6. GitHub Free privado: sin protección de rama ni rulesets; público sí y Actions gratis. Recomendado: repo público, MIT código, CC BY-SA 4.0 contenido.
7. Stack: Astro 7.4.14, Pagefind 1.6.0 (multilingüe por `lang`), `@lhci/cli` 0.16.1, satori 0.64.3, astro-og-canvas 0.13.3. Fuentes pixel y JetBrains/IBM Plex Mono: todas OFL.
8. Sin verificar: precios de dominios, Umami, que Privacy & messaging sea gratis, redacción del CP, GitHub Projects gratis, versión de lychee-action.
