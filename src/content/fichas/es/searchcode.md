---
titulo: "searchcode"
descripcion: "Servicio que analiza y busca código en repositorios git públicos: lenguajes, complejidad, búsqueda de texto y detección de credenciales, por web o API."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

searchcode es un servicio para **entender un repositorio de código público sin descargarlo**. Le das la dirección de un repositorio y te devuelve un análisis: qué lenguajes usa, cuántas líneas y archivos tiene, la complejidad, las tecnologías que emplea y hallazgos de calidad y seguridad. También permite buscar texto dentro de ese repositorio y leer archivos concretos.

Hoy el servicio funciona **repositorio a repositorio**: no es un buscador global de código. Se usa desde su web, desde una API REST y desde un servidor MCP, una conexión pensada para que asistentes de IA lo consulten. Su portada indica que es gratis durante la beta, sin registro ni clave.

Sirve para:

- Hacerte una idea rápida de un proyecto de código abierto antes de usarlo.
- Revisar un repositorio propio en busca de claves y tokens olvidados (su análisis incluye un resumen de credenciales con archivo, línea y nivel de confianza).
- Buscar dónde se usa una función o una cadena dentro de un repositorio.

## Instalación

No se instala: entra en https://searchcode.com/ y pega la dirección de un repositorio. Para usarlo desde la terminal se llama a su API; para un asistente de IA, se añade su servidor MCP en `https://api.searchcode.com/v1/mcp` (con Claude Code: `claude mcp add --transport http searchcode https://api.searchcode.com/v1/mcp`).

## Ejemplo práctico

Caso: quieres conocer un proyecto de código abierto antes de adoptarlo. Probado con la API REST sobre `boyter/scc` (el repositorio de su propio autor).

1. Pide el análisis del repositorio:

   ```bash
   curl -s -X POST -H 'Content-Type: application/json' \
     "https://api.searchcode.com/api/v1/code_analyze?client=mi-prueba" \
     -d '{"repository":"https://github.com/boyter/scc","detail_level":"summary"}'
   ```

2. La respuesta es JSON. Resumen: 217 archivos y unas 91.000 líneas, de las que casi el 80 % es Go (185 archivos); el resto, mayormente JSON, Markdown, HTML y scripts.
3. Busca un término dentro del repositorio:

   ```bash
   curl -s -X POST -H 'Content-Type: application/json' \
     "https://api.searchcode.com/api/v1/code_search?client=mi-prueba" \
     -d '{"repository":"https://github.com/boyter/scc","query":"ignore","max_matches_per_file":1}'
   ```

   Devolvió 1.123 coincidencias, mostrando las primeras 20 con archivo, línea y contexto.
4. Para ver los hallazgos de calidad o seguridad, usa `code_get_findings`; para el contenido de un archivo, `code_get_file`. La lista completa de funciones está en el archivo `openapi.json` del sitio.

## Requisitos y limitaciones

- Solo repositorios **públicos**. La dirección que escribes se envía al servicio.
- Gratis durante la beta, según su portada; hay una oferta para empresas.
- No es un buscador sobre todo GitHub: analiza el repositorio que le indiques.
- Un hallazgo de credenciales puede ser un falso positivo: revísalo a mano.

## Errores frecuentes

- **`404 page not found` en una dirección antigua como `/api/codesearch_I/`** → esa API ya no existe. Usa `https://api.searchcode.com/api/v1/<función>`.
- **La búsqueda devuelve «has_more: true»** → hay más resultados que los mostrados; afina la consulta o usa los filtros `code_filter` y `max_matches_per_file`.

## Alternativas

Para revisar **un repositorio tuyo en local**, incluyendo su historial de commits, Gitleaks es más completo y no envía nada fuera. Para buscar en el código de **páginas web** y no en repositorios, PublicWWW.
