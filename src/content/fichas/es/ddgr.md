---
titulo: "ddgr"
descripcion: "Buscador de DuckDuckGo para la terminal, de código abierto. Muestra resultados de búsqueda sin abrir el navegador, con atajos de teclado."
actualizada: 2026-12-15
---

## Qué es y para qué sirve

ddgr es una herramienta de código abierto que hace búsquedas en DuckDuckGo desde la terminal. Muestra los resultados
en la propia consola, con título, enlace y resumen, y permite abrir un enlace en el navegador.

En una investigación sirve para lanzar búsquedas rápidas sin salir del terminal, por ejemplo mientras mantienes
abiertos otros scripts o registros. Como cualquier buscador, sus resultados dependen de DuckDuckGo y de cómo lo
consultes.

## Instalación

ddgr se instala con pip3:

```bash
pip3 install ddgr
```

El repositorio oficial lista también otras formas de instalación, como el gestor de paquetes de tu sistema, en
[github.com/jarun/ddgr](https://github.com/jarun/ddgr).

## Ejemplo práctico

Una búsqueda sencilla de un término genérico:

```bash
ddgr "herramientas de archivo web"
```

Aparece una lista de resultados numerados. Desde esa lista puedes abrir un enlace en el navegador. Si quieres copiar
una dirección al portapapeles, ddgr usa las herramientas del sistema que ya tengas instaladas.

## Requisitos y limitaciones

- Python 3 y pip.
- Un terminal. En Linux, para copiar enlaces hace falta una herramienta de portapapeles como `xclip` o `wl-copy`.
- Los resultados dependen de DuckDuckGo: pueden variar entre búsquedas o cambiar con el tiempo.
- No busca dentro de sitios cerrados ni en redes sociales con la misma profundidad que un buscador general.

## Errores frecuentes

- **`ddgr: command not found`.** La carpeta de scripts de pip no está en el PATH. Revisa tu instalación de Python.
- **No se copia el enlace.** Instala la herramienta de portapapeles de tu sistema.
- **No aparecen resultados.** Prueba otros términos o una búsqueda más corta, y comprueba tu conexión.

## Alternativas

DuckDuckGo en el navegador ofrece las mismas búsquedas con más opciones visuales. Si prefieres otro buscador sin
interfaz de terminal, Startpage y Brave Search cubren necesidades parecidas.
