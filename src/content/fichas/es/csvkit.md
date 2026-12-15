---
titulo: "csvkit"
descripcion: "Suite de herramientas de terminal para leer, cortar, resumir y consultar ficheros CSV. Útil para ordenar listas exportadas de una investigación."
actualizada: 2026-12-15
---

## Qué es y para qué sirve

csvkit es un conjunto de utilidades de código abierto para trabajar con ficheros CSV desde la terminal. Permite
elegir columnas, ver los datos como una tabla legible, calcular estadísticas y lanzar consultas SQL sobre un
fichero, todo sin abrir una hoja de cálculo.

En una investigación sirve para limpiar y cruzar listas que exportas de otras herramientas: resultados de
búsquedas, inventarios de dominios o registros públicos. Como trabaja en la terminal, se puede encadenar en
scripts y repetir el mismo proceso sobre datos nuevos.

## Instalación

csvkit se instala con pip. Necesita Python:

```bash
pip install csvkit
```

La documentación oficial, con la lista completa de comandos, está en
[csvkit.readthedocs.io](https://csvkit.readthedocs.io/en/latest/).

## Ejemplo práctico

Un fichero de muestra con datos ficticios, `ejemplo.csv`:

```csv
nombre,dominio
Ana,example.com
Luis,example.org
```

Tres comandos sobre ese fichero:

```bash
csvlook ejemplo.csv
csvcut -c dominio ejemplo.csv
csvstat ejemplo.csv
```

`csvlook` muestra una tabla legible, `csvcut` extrae solo la columna indicada y `csvstat` resume cada columna.

## Requisitos y limitaciones

- Python y pip.
- Los ficheros muy grandes pueden tardar mucho en procesarse.
- Un CSV mal formado (comillas sin cerrar, separadores mezclados) da errores o resultados incompletos.
- No sustituye a una base de datos cuando los datos cambian constantemente.

## Errores frecuentes

- **`UnicodeDecodeError`.** El fichero no está en UTF-8. Indica la codificación con la opción `-e` del comando.
- **Columnas desplazadas.** El separador no es una coma. Usa `-d` para indicar el separador correcto.
- **`command not found`.** Los comandos no están en el PATH. Revisa la carpeta de scripts de tu instalación de
  Python.

## Alternativas

Para una consulta puntual, una hoja de cálculo basta. csvkit compensa cuando el fichero es grande, cuando el
proceso se repite o cuando quieres dejarlo en un script.
