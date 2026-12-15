---
titulo: "Sherloq"
descripcion: "Herramientas de código abierto para el análisis forense de imágenes, con interfaz gráfica en Python. Sirven para detectar retoques y zonas clonadas."
actualizada: 2026-12-15
---

## Qué es y para qué sirve

Sherloq es un conjunto de herramientas de código abierto para el análisis forense de imágenes digitales. Su
interfaz gráfica, escrita en Python, reúne técnicas como el análisis de niveles de error (ELA), la detección de zonas clonadas, el análisis de
ruido y los histogramas por canal.

En una investigación sirve para comprobar si una imagen ha sido manipulada, por ejemplo una foto que circula
como prueba de algo. Un resultado sospechoso no demuestra manipulación: indica dónde mirar más despacio. Las
conclusiones deben apoyarse en la imagen original y en su contexto.

## Instalación

Sherloq usa Python 3.11 y se instala con `uv`, que el proyecto recomienda por funcionar igual en Linux, macOS y
Windows. Desde la carpeta donde quieras el proyecto:

```bash
git clone https://github.com/GuidoBartoli/sherloq.git
cd sherloq
uv venv --python 3.11
uv pip install -r gui/requirements.txt
```

Después, activa el entorno (`source .venv/bin/activate` en Linux y macOS) y lanza la aplicación con
`python -m gui.sherloq_app`. Las instrucciones completas están en el
[repositorio oficial](https://github.com/GuidoBartoli/sherloq#installation).

## Ejemplo práctico

Abre una imagen pública de prueba desde la aplicación. Revisa primero los metadatos y después las herramientas de
análisis de niveles de error. Anota qué zonas destacan y compáralas con el resto de la imagen. Si hay una zona
sospechosa, busca una versión original de la misma foto para contrastar.

## Requisitos y limitaciones

- Python 3.11, `uv` y una pantalla para la interfaz gráfica.
- Las herramientas que usan inteligencia artificial necesitan dependencias adicionales que se instalan aparte.
- Un análisis de niveles de error o de histograma no prueba por sí solo una manipulación. Las imágenes comprimidas o
  reescaladas por redes sociales generan falsos positivos.
- Algunas funciones están marcadas como experimentales en el proyecto.

## Errores frecuentes

- **`uv: command not found`.** Instala `uv` siguiendo su guía oficial y repite el comando.
- **La aplicación no arranca.** Comprueba que el entorno virtual está activado y que usas Python 3.11.
- **Todo aparece como sospechoso.** La imagen puede haber pasado por compresión o redes sociales. Busca el original.

## Alternativas

FotoForensics ofrece un análisis de niveles de error en el navegador, sin instalar nada. Es más rápido para una
primera comprobación, pero Sherloq permite revisar varias técnicas sobre la misma imagen.
