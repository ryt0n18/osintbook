---
titulo: "pyWhat"
descripcion: "Herramienta de terminal que identifica qué tipo de dato contiene un texto o un fichero: identificadores, formatos o codificaciones conocidas."
actualizada: 2026-12-15
---

## Qué es y para qué sirve

pyWhat es una herramienta de código abierto que intenta identificar qué es un texto o un fichero. Reconoce
formatos y patrones conocidos, como ciertos identificadores, codificaciones y tipos de datos, y puede buscar
dentro de un fichero. Su lógica se basa en reglas que el proyecto mantiene y que cualquiera puede revisar en su
repositorio.

En una investigación sirve para clasificar cadenas sueltas que aparecen en un documento o en un registro:
¿es un identificador, una codificación en base 64, un hash? La respuesta es orientativa: indica qué patrón encaja,
pero no demuestra el origen del dato.

## Instalación

pyWhat se instala con pip3 y añade los comandos `what` y `pywhat`:

```bash
pip3 install pywhat
```

El repositorio oficial, con las opciones de instalación alternativas, está en
[github.com/bee-san/pyWhat](https://github.com/bee-san/pyWhat).

## Ejemplo práctico

Un texto de prueba cualquiera, por ejemplo una cadena sin significado propio:

```bash
what "Hola mundo"
```

La salida indica qué patrones encajan con ese texto, si alguno. Si no encaja ninguno, la herramienta no
encuentra un tipo conocido, y eso también es un resultado. Prueba después con un fichero de texto de prueba
para ver cómo busca dentro de él.

## Requisitos y limitaciones

- Python 3 y pip.
- Las identificaciones son probabilísticas: un patrón puede encajar sin que el dato sea lo que parece.
- La versión publicada en PyPI es la que debes usar como referencia; las funciones del repositorio pueden
  estar por delante.
- No descifra ni recupera información oculta.

## Errores frecuentes

- **`command not found: what`.** La carpeta de scripts de pip no está en el PATH. Comprueba la instalación con
  `pip3 show pywhat`.
- **Demasiados resultados.** Usa el texto completo y no fragmentos cortos, que encajan con más patrones.
- **Un resultado parece erróneo.** Contrasta el tipo indicado con la documentación del formato antes de usarlo.

## Alternativas

Para identificar hashes concretos, herramientas especializadas en hashes ofrecen más detalle. pyWhat sirve para
una primera clasificación general de textos y ficheros.
