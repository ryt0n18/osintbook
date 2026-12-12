---
titulo: "WhatWeb"
descripcion: "Identifica la tecnología de una web (servidor, gestor de contenidos, bibliotecas JavaScript) a partir de sus respuestas HTTP. Herramienta de terminal."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

WhatWeb es un escáner de webs de línea de comandos, escrito en Ruby. Responde a una pregunta sencilla: qué hay detrás de un sitio. Detecta el servidor, el gestor de contenidos (como WordPress), los frameworks, las bibliotecas JavaScript, las herramientas de analítica y, cuando puede, sus versiones. Para eso usa más de mil complementos (plugins), cada uno busca una pista distinta: una cabecera, una etiqueta `meta`, un archivo por defecto.

En una investigación sirve para saber con qué está construido un sitio antes de estudiarlo, o para comprobar qué versión publica tu propia web. Un detalle importante: por defecto (nivel de agresividad 1) hace **una sola petición HTTP** a cada objetivo. Los niveles 3 y 4 envían muchas más, así que úsalos solo en sitios que administres o en los que tengas permiso.

## Instalación

WhatWeb necesita Ruby. En Debian o Ubuntu, la wiki del proyecto propone instalarlo con `sudo apt install ruby ruby-dev libopenssl-ruby`. Después, descarga el repositorio e instala sus dependencias:

```bash
git clone https://github.com/urbanadventurer/WhatWeb.git
cd WhatWeb
gem install bundler
bundle install
./whatweb --version
```

La wiki también describe `make install`, que lo instala en todo el sistema y necesita permisos de administrador. Con `bundle install` no hace falta tocar el sistema.

## Ejemplo práctico

Vamos a identificar el dominio reservado `example.com` y guardar el resultado en JSON, con el nivel de agresividad por defecto:

```bash
./whatweb --log-json=ejemplo-whatweb.json example.com
```

Por la pantalla verás una línea por objetivo. Cada línea empieza por la dirección y el código de respuesta HTTP (por ejemplo `200 OK`), y después lista entre corchetes cada componente detectado: el servidor, las cookies, el título de la página, los scripts y, si lo sabe, la versión. El archivo JSON contiene la misma información en formato de datos, lista para procesar con `jq`.

Aquí no se muestra una salida concreta; estos son los pasos. Si escaneas varias webs, guarda sus direcciones en un archivo y pásalo con `-i lista.txt`.

## Requisitos y limitaciones

- Ruby. La wiki indica que WhatWeb funciona en entornos Ruby 2.x.
- Solo ve lo que el sitio muestra a cualquier visitante. Lo que queda oculto detrás de un inicio de sesión no aparece.
- Las detecciones son indicios, no certezas. Un sitio que oculta sus cabeceras o su código puede dar resultados incompletos.
- La lista de complementos cambia con cada versión. La última publicación en GitHub es la 0.6.4, de abril de 2026.
- Es software libre con licencia GPLv2.

## Errores frecuentes

- **`ruby: command not found`** → Ruby no está instalado. Instálalo con tu gestor de paquetes antes de seguir.
- **`bundle: command not found`** → ejecuta primero `gem install bundler`.
- **Error al compilar la gema `json` en macOS antiguo** → la wiki indica que, en macOS Catalina, el Ruby del sistema no compila algunas gemas. Instala una versión más reciente de Ruby.
- **Pocos resultados en un sitio que sí usa tecnologías conocidas** → prueba con `-a 3`, que hace más peticiones. Úsalo solo en sitios autorizados.

## Alternativas

urlscan.io muestra las tecnologías y los recursos de una web en su informe, sin que tú lances peticiones desde tu equipo. Shodan identifica servicios a partir de su propio índice. WhatWeb es la opción directa cuando quieres una consulta puntual y controlada desde tu terminal.
