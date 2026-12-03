# Método de la fase 0 (brief que recibieron los subagentes)

Fecha de hoy: 2026-12-03. Escribe SIEMPRE en español (puedes citar títulos y palabras clave en su idioma original).

## Contexto

OsintBook será una web pública, gratuita y multilingüe de referencia sobre herramientas OSINT (fichas con
instalación por plataforma, ejemplos y tutoriales). Enfoque **educativo y defensivo**: nada de stalkerware,
spyware, servicios de doxing, bases de datos filtradas descargables ni herramientas cuyo único uso sea acosar
o entrar sin permiso. Estamos en la fase 0: investigar el ecosistema para saber qué existe, qué hace bien,
qué le falta y qué huecos podemos ocupar.

## Reglas obligatorias

1. **Cita la fuente de cada dato** (URL). Si no lo has podido comprobar tú mismo en esta sesión, escribe
   `sin verificar`. No inventes cifras de tráfico, licencias ni fechas.
2. **Tráfico**: solo si hay una fuente pública (página pública de Similarweb, Semrush, Ahrefs, datos que
   publique la propia web, estrellas/forks de GitHub, suscriptores de Reddit/YouTube/Telegram, miembros de
   Discord…). Indica la fuente y la fecha. Si no hay dato, `sin dato`.
3. **No copies textos** de otras webs. Toma datos y enlaces y redacta tú. Como mucho, citas de menos de 15
   palabras entre comillas y con fuente.
4. **Licencia**: comprueba la licencia del contenido o del repo (LICENSE de GitHub, pie de la web, términos).
   Di qué podríamos reutilizar (datos, enlaces, nada) y qué no.
5. **Vivo o abandonado**: mira fecha del último post, último commit o última actualización visible.
6. **Ética**: si una web o herramienta es stalkerware, doxing, venta de datos personales o bases filtradas,
   anótala igualmente pero márcala como `excluir` y di por qué.
7. Usa WebSearch y WebFetch (o el agente `web-fetch` si no tienes WebFetch). Si una web bloquea el acceso
   automático, no insistas: usa otra fuente y márcalo.
8. No des de alta cuentas, no rellenes formularios, no descargues ni ejecutes nada.

## Qué entregar

### A) Un informe Markdown por idioma o región en `docs/investigacion/<archivo>.md`

Estructura:

```
# <Idioma / región> — ecosistema OSINT
Fecha de la investigación: 2026-12-03 · Investigado por: subagente <nombre>

## Resumen (5-10 líneas)
## Webs, directorios y comunidades
### <Nombre>
- URL:
- Idioma / país:
- Tipo: directorio | blog | curso | comunidad | herramienta | newsletter | foro | canal
- Tráfico estimado: <dato> (fuente, fecha) | sin dato
- Qué ofrece:
- Cómo lo organiza:
- Qué hace bien:
- Qué le falta:
- Estado: viva | poco activa | abandonada (prueba: …)
- Licencia y reutilización:
- Fuentes:
(repetir para cada web; al menos 8-15 por idioma si existen)
## Herramientas propias de este idioma o región (las que no son conocidas fuera)
## Huecos que vemos para OsintBook
## Palabras clave y búsquedas habituales en este idioma (si las detectas)
## Pendiente / sin verificar
```

### B) Un fragmento CSV con las herramientas en un fragmento CSV (ya fusionado en `herramientas.csv`)

Escríbelo con el módulo `csv` de Python (`python3 -I`), codificación UTF-8, separador coma, con cabecera
EXACTA:

```
nombre,url_oficial,repo,categorias,plataformas,precio,open_source,requiere_cuenta_api,estado,idioma_origen,apto,motivo_no_apto,aparece_en,verificado,notas
```

- `url_oficial`: web oficial. `repo`: repositorio ORIGINAL (nunca forks, mirrors, webs de descargas ni
  acortadores). Vacío si no hay.
- `categorias` (varias con `|`), usa estos slugs: `personas-usuarios`, `correos`, `telefonos`,
  `redes-sociales`, `dominios-dns`, `ip-infraestructura`, `imagenes-video`, `geolocalizacion`,
  `mapas-satelite`, `empresas-finanzas`, `transporte`, `criptomonedas`, `filtraciones-brechas`,
  `archivo-web`, `documentos-metadatos`, `dark-web`, `frameworks-automatizacion`, `wifi-radio`,
  `codigo-fuente`, `noticias-desinformacion`, `gobierno-registros`, `buscadores`, `navegacion-opsec`.
  Si hace falta otra, invéntala con el mismo estilo y anótala en `notas`.
- `plataformas` (varias con `|`): `web`, `windows`, `macos`, `linux`, `android`, `ios`, `extension`,
  `cli`, `docker`, `distro`, `hardware`.
- `precio`: `gratis` | `freemium` | `pago` | `sin verificar`.
- `open_source`: `si` | `no` | `sin verificar`.
- `requiere_cuenta_api`: `no` | `cuenta` | `api` | `cuenta|api` | `sin verificar`.
- `estado`: `activa` | `sin mantener` | `desaparecida` | `sin verificar` (si es repo, pon en `notas` la
  fecha del último commit o release que hayas visto).
- `idioma_origen`: código ISO (`en`, `es`, `ru`…) del idioma de la herramienta.
- `apto`: `si` | `no` | `revisar`. `motivo_no_apto`: por qué (stalkerware, doxing, venta de datos,
  bases filtradas, sin uso legítimo…).
- `aparece_en`: en qué webs/listas la has visto (nombres cortos separados por `|`).
- `verificado`: `si` si has abierto tú la web o el repo y existe; `no` si solo la has visto en una lista.
- Sin duplicados dentro de tu fragmento. El orquestador fusionará todos los fragmentos.

### C) Respuesta final al orquestador

Máximo 15 líneas: archivos escritos, nº de webs y de herramientas, los 3-5 hallazgos más útiles para el
plan (huecos, buenas ideas de organización, problemas de licencia) y lo que quedó sin verificar.
