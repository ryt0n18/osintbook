---
titulo: "Gitleaks"
descripcion: "Herramienta de terminal que busca contraseñas, claves de API y tokens olvidados en repositorios git, carpetas y archivos, incluido su historial."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Gitleaks es una herramienta de línea de comandos que **busca secretos** (contraseñas, claves de API, tokens de acceso) dentro de código. Lee repositorios git, carpetas sueltas o texto que le pases por la entrada estándar, y compara cada línea con un conjunto de reglas.

Lo importante es que puede revisar el **historial** de un repositorio, no solo los archivos actuales. Un secreto que alguien subió y borró en el commit siguiente sigue ahí, en commits antiguos, para cualquiera que clone el repositorio.

Úsala de forma defensiva:

- Revisar tus propios repositorios, o los de tu organización, antes de publicarlos.
- Descubrir qué claves hay que **revocar y regenerar** tras un descuido.
- Poner una comprobación automática (en la CI o como *pre-commit*, un paso que se ejecuta antes de cada commit) para que no vuelva a pasar.

Según su README oficial, el proyecto está «completo en funciones»: las próximas versiones serán solo parches de seguridad, y el autor ha pasado a trabajar en otra herramienta, Betterleaks. Sigue siendo válida para el uso diario.

## Instalación

Hay tres vías:

- **macOS**: con Homebrew, el comando del YAML.
- **Docker**: imagen oficial en `ghcr.io/gitleaks/gitleaks`; montas la carpeta a revisar como volumen.
- **Linux y Windows**: descarga el binario de la página de versiones del repositorio, descomprímelo y ejecútalo.

Comprueba que funciona con:

```bash
gitleaks version
```

## Ejemplo práctico

Caso: antes de publicar un repositorio, quieres saber si alguna vez se subió una clave. Lo probamos con un repositorio de juguete (versión 8.30.1, Linux) donde un usuario ficticio, `osintbook_demo`, subió un `config.env` con un token inventado y lo borró en el commit siguiente.

1. Entra en la carpeta del repositorio y escanea su historial con la salida detallada y los secretos parcialmente ocultos:

   ```bash
   gitleaks git -v --redact=60 .
   ```

2. Resultado:

   ```text
   Finding:     GITHUB_TOKEN=ghp_Xk9dQ2mPz7Lr...
   Secret:      ghp_Xk9dQ2mPz7Lr...
   RuleID:      github-pat
   Entropy:     5.271928
   File:        config.env
   Line:        1
   Commit:      360fd6fc1aa3a84bba789af207acff2f87cef435
   Author:      osintbook_demo
   Email:       demo@example.com
   ```

3. Lee el hallazgo: `RuleID` dice qué tipo de secreto cree que es, `File` y `Line` dónde está y `Commit` en qué momento se subió. Aunque el archivo ya no exista, el token sigue en ese commit.
4. Actúa: **revoca el token** en el servicio que lo emitió y crea uno nuevo. Reescribir el historial no basta, porque otras copias del repositorio ya pueden tenerlo.

Fíjate en que `gitleaks dir .` sobre esa misma carpeta **no encontró nada**, porque el archivo ya no estaba en disco. Para historial, usa `git`.

## Requisitos y limitaciones

- No necesita cuenta ni conexión: todo se ejecuta en tu equipo.
- Detecta lo que encaja con sus reglas. Un secreto con un formato raro puede pasar desapercibido, y una cadena que parece un secreto puede ser un falso positivo. Cada hallazgo hay que revisarlo a mano.
- Para silenciar falsos positivos se usan un archivo de configuración propio, un archivo `.gitleaksignore` o una línea de referencia (*baseline*) con los hallazgos ya revisados.
- Termina con código de salida 1 si encuentra algo, lo que hace fallar una CI. Se puede cambiar con `--exit-code`.
- Por defecto no entra en archivos comprimidos ni decodifica contenido codificado; se activa con `--max-archive-depth` y `--max-decode-depth`.

## Errores frecuentes

- **`gitleaks dir` no encuentra un secreto que sabes que existió** → ese comando solo mira los archivos actuales. Usa `gitleaks git` para el historial.
- **Los secretos salen en claro en el informe** → añade `--redact` para ocultarlos en pantalla y en el informe antes de compartirlo.
- **La CI falla en cada ejecución por hallazgos antiguos** → crea un informe con `--report-path` y úsalo como línea de referencia con `--baseline-path`; solo se avisará de lo nuevo.
- **Un comando `detect` o `protect` de un tutorial antiguo no aparece en la ayuda** → desde la 8.19.0 se sustituyeron por `git`, `dir` y `stdin`; los antiguos siguen funcionando, aunque ocultos.

## Alternativas

Gitleaks es una buena primera opción por ser un único programa, rápido y sin dependencias. Si lo que quieres es revisar un repositorio público ajeno sin descargarlo, searchcode ofrece un análisis en línea que incluye búsqueda de credenciales. Para buscar en el código fuente de páginas web, y no en repositorios, mira PublicWWW.
