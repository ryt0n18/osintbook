---
titulo: "TorBot"
descripcion: "Rastreador de la dark web: recorre sitios .onion y sus enlaces, guarda el árbol de páginas y saca datos de contacto. Necesita Tor."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

TorBot es un programa de terminal que parte de una dirección, sigue sus enlaces hasta la profundidad que tú indiques
y deja un registro de lo que encuentra. Está pensado sobre todo para la **dark web**, es decir, las direcciones
`.onion`, a las que solo se llega a través de la red Tor.

En una investigación sirve para:

- Revisar **título, dominio y estado** de un conjunto de sitios `.onion` que aparecen en un informe.
- Ver **qué enlaza con qué**: el árbol de páginas que sale de una dirección, guardado en JSON o dibujado en la terminal.
- Extraer datos de contacto que aparecen en las páginas (correos, teléfonos) para decidir si merecen más análisis.

Un sitio de la dark web cambia o desaparece con facilidad. Por eso el valor de la herramienta está en dejar
constancia ordenada de cada revisión, con su fecha.

## Instalación

Necesita **Python 3.11** (el README pide 3.11.5 o superior). Desde la carpeta del repositorio clonado, crea un
entorno virtual para no mezclar dependencias con el sistema:

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
python -m pip install -e .
```

Para usar direcciones `.onion` hace falta **Tor en marcha**, con su proxy SOCKS5 en `127.0.0.1:9050` (valores por
defecto). Si no usas Tor, añade `--disable-socks5` a los comandos.

## Ejemplo práctico

Imagina que un informe interno cita un sitio y quieres saber si sigue activo y a qué otras páginas enlaza. Antes
de tocar una dirección de la dark web, practica con una web normal. Usamos `example.com`, un dominio reservado para
documentación:

```bash
python main.py -u https://example.com --disable-socks5 --info
```

Salida de nuestra prueba (TorBot 4.4.0, Linux, Python 3.11, sin Tor), resumida:

| Title | URL | Status | Phone Numbers | Emails | Category |
|---|---|---|---|---|---|
| Example Domain | https://example.com | 200 OK | [] | [] | Streaming Services |

Fíjate en la columna **Category**: la asigna el programa de forma automática y aquí se equivoca, porque
`example.com` no es un servicio de streaming. Trata esa columna como una pista, no como un dato.

Después, el árbol de enlaces:

```bash
python main.py -u https://example.com --disable-socks5 --depth 1 --visualize tree
```

En esta prueba la salida fue solo la página de partida. Con una dirección `.onion` el procedimiento es el mismo,
pero sin `--disable-socks5` y con Tor activo. Sustituye la dirección por la que estés investigando. Esta ficha no
incluye ninguna dirección de la dark web.

## Requisitos y limitaciones

- **Python 3.11**, según el README (3.11.5 o superior). Con Python 3.14 la instalación falla, porque el archivo
  de requisitos fija `pyinstaller==6.8.0`, que no tiene paquete para esa versión.
- **Tor**, para la dark web. Sin Tor solo sirve para sitios normales, usando `--disable-socks5`.
- Cada rastreo visita **hasta 100 páginas distintas**, según el README, y acepta respuestas de 1 MiB como máximo.
- Las categorías y la detección de datos de contacto son automáticas: pueden fallar, como vimos en el ejemplo.
- Incluye un análisis opcional con IA (`torbot analyze`) que por defecto usa un modelo local con Ollama. **No lo
  hemos probado** en esta ficha.
- **Riesgo alto.** La dark web contiene sitios maliciosos y material ilegal, y un rastreador pide páginas sin que
  mires cada una. Ejecútalo desde una máquina aislada, como una máquina virtual.
- Los correos y teléfonos que extrae son **datos de personas**. Si los guardas, tratas datos personales y debes
  tener una razón legítima para ello. Úsalo para entender una amenaza o una exposición de tu propia organización.

## Errores frecuentes

- **`No module named 'torbot'` al ejecutar `main.py`** → la instalación no terminó en el entorno activo. Activa el
  `.venv` y repite `python -m pip install -e .`.
- **`Could not find a version that satisfies the requirement pyinstaller==6.8.0`** → estás con una versión de Python
  sin paquete para esa dependencia. Crea el entorno con Python 3.11.
- **Errores de proxy al consultar un sitio `.onion`** → Tor no está en marcha o el proxy no está en el puerto que
  espera TorBot. Arranca Tor o indica el host y el puerto con `--host` y `--port`.
- **`externally-managed-environment` al instalar** → no instales con el `pip` del sistema; usa el entorno virtual.

## Alternativas

TorBot sirve para **rastrear** y dejar un registro. Si lo que quieres es **buscar** contenido en la dark web por
palabras clave, mira Ahmia, un buscador de servicios `.onion`. Si solo necesitas comprobar si unas direcciones
siguen respondiendo, ONIOFF hace menos y es más sencillo.
