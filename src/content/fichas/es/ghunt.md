---
titulo: "GHunt"
descripcion: "Herramienta de terminal que consulta datos públicos de una cuenta de Google a partir del correo. Úsala para revisar qué muestra Google de tu propia cuenta."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

GHunt es una herramienta de terminal, escrita en Python, que consulta servicios de Google y devuelve información sobre una cuenta a partir de su correo, de su identificador interno (el *Gaia ID*) o de un archivo de Drive. Lo que sale depende de lo que la cuenta tenga **público**: por ejemplo el nombre, la foto de perfil o el contenido compartido en abierto. Sus módulos son `email`, `gaia`, `drive`, `geolocate` y `spiderdal`.

Para ti, lo más valioso es la mirada **defensiva**: pasa tu propio correo y comprueba qué ve cualquiera sin tu permiso. Si aparece tu nombre completo, una foto o contenido que no sabías que era público, ajusta la privacidad de tu cuenta de Google antes de que lo haga otro.

El autor la describe como un marco «ofensivo» para Google; por eso conviene usarla solo con cuentas propias o de tu organización.

## Instalación

GHunt pide Python 3.10 o superior. Se instala con `pipx`, que la deja en un entorno aislado (los comandos están arriba, copiados de su README).

Para ejecutarla necesita **iniciar sesión** con una cuenta de Google:

```bash
ghunt login
```

Elige uno de los métodos asistidos y completa el paso con la extensión **GHunt Companion**, que el propio README enlaza desde la tienda de Firefox y la de Chrome. La extensión le pasa a GHunt las cookies de tu sesión.

Como esas cookies equivalen a tener la cuenta abierta, es prudente usar una cuenta secundaria creada para esto y no la principal.

## Ejemplo práctico

Caso: revisar qué muestra Google de tu cuenta. Probado con la versión 2.3.4 en Linux. `ghunt --help` lista los módulos: `login`, `email`, `gaia`, `drive`, `geolocate` y `spiderdal`.

1. Instala GHunt e inicia sesión con `ghunt login` (ver Instalación).
2. Lanza la consulta sobre tu correo. Sin sesión, GHunt no consulta nada:

```bash
ghunt email osintbook_demo@example.com
```

Sin sesión devuelve `GHuntInvalidSession: Please generate a new session by doing => ghunt login`. Con sesión iniciada, el comando sobre tu cuenta (y su exportación a JSON) es:

```bash
ghunt email tu_correo@gmail.com --json mis_datos.json
```

3. Lee el informe y fíjate en qué datos salen **sin** que los hayas publicado a propósito.
4. Ajusta la privacidad de tu cuenta de Google y repite hasta que solo salga lo que quieres.

## Requisitos y limitaciones

- Necesita Python 3.10+, una cuenta de Google para iniciar sesión y, de forma práctica, la extensión de navegador.
- Es un proyecto sin versiones recientes en GitHub (la última etiqueta es la 2.2.0, de 2024), aunque el paquete de PyPI llega a la 2.3.4 y el repositorio tuvo actividad en 2026. Google cambia sus servicios a menudo y algún módulo puede dejar de funcionar.
- La licencia es AGPL; GitHub no la reconoce automáticamente, así que lee el archivo `LICENSE` del repositorio antes de reutilizar su código.
- Solo ve datos que la cuenta haya dejado públicos.
- No la uses sobre cuentas ajenas. Es lo que el autor reserva para investigaciones personales o con permiso.

## Errores frecuentes

- **`GHuntInvalidSession: Please generate a new session by doing => ghunt login`** → todavía no has iniciado sesión o la sesión caducó. Ejecuta `ghunt login` otra vez.
- **Falla `pip install ghunt` en Python muy reciente (Pillow no compila)** → el paquete fija una versión antigua de Pillow que no tiene paquete para Python 3.14. Usa un Python 3.10-3.13 con `pipx`.
- **`ghunt: command not found`** → ejecuta `pipx ensurepath` y abre una terminal nueva.

## Alternativas

Si solo quieres saber en qué webs está registrado tu correo, Holehe es más sencilla y no necesita iniciar sesión. Epieos ofrece una comprobación parecida de Google desde el navegador, sin instalar nada. GHunt es mejor cuando quieres el detalle de una cuenta de Google y puedes asumir el paso de la sesión.
