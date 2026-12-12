---
titulo: "ONIOFF"
descripcion: "Comprueba una lista de direcciones .onion e indica cuáles responden y su título. Utilidad pequeña para revisar enlaces de la dark web. Necesita Tor."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

ONIOFF es un programa de línea de comandos, escrito en Python, que revisa **direcciones `.onion`** de la red Tor.
Le das una lista de direcciones y te dice cuáles responden y qué título tiene cada una. No busca enlaces nuevos:
trabaja solo con las que tú le das.

En una investigación sirve para:

- Comprobar si unos enlaces de la dark web, sacados de un informe, siguen activos.
- Separar los sitios que responden de los que no antes de dedicar tiempo a revisarlos.
- Guardar el resultado en un fichero, para tener constancia de qué estaba activo en una fecha.

Hace una sola cosa, y por eso es fácil de entender: el programa principal es un único fichero de Python.

## Instalación

Clona el repositorio e instala sus dependencias con `pip3`:

```bash
git clone https://github.com/k4m4/onioff.git
cd onioff
pip3 install -r requirements.txt
```

Para comprobar que arranca, ejecuta `python3 onioff.py -h`. Para que las comprobaciones funcionen, Tor tiene que
estar configurado y en marcha.

## Ejemplo práctico

Supón que un informe interno lista tres direcciones `.onion` que hay que revisar. Las guardas en un fichero, una
por línea, con marcadores en lugar de direcciones reales:

```text
http://<direccion-1>.onion/
http://<direccion-2>.onion/
http://<direccion-3>.onion/
```

Sustituye los marcadores por las direcciones de tu informe y ejecuta:

```bash
python3 onioff.py -f direcciones.txt -o informe.txt -a
```

Con `-a` solo se registran en el informe las direcciones que responden. Esta ficha **no muestra una salida de
comprobación**: no la ejecutamos con Tor en marcha. Lo que sí probamos fue la instalación y el arranque del programa:

```text
$ python3 onioff.py --version
ONIOFF v2.1
```

La versión 2.1 es la que muestra el código del repositorio. La última versión etiquetada es la 2.0.

## Requisitos y limitaciones

- **Python 3** y **Tor configurado y en marcha**. Sin Tor no hay forma de llegar a las direcciones `.onion`.
- Solo comprueba las direcciones que le das. No rastrea páginas ni sigue enlaces.
- **Sin mantenimiento.** El último cambio del repositorio es de 2019. En nuestra prueba instaló y arrancó con
  Python 3.14, pero no comprobamos las funciones con Tor.
- **Riesgo alto.** Comprobar que una dirección responde ya es conectar con un servicio desconocido de la dark web.
  Hazlo desde una máquina aislada, como una máquina virtual, y nunca desde tu equipo personal.

## Errores frecuentes

- **`externally-managed-environment` al instalar** → Python del sistema no deja instalar paquetes fuera de un
  entorno. Crea uno antes: `python3 -m venv .venv` y `source .venv/bin/activate`, y luego `pip3 install -r requirements.txt`.
- **Todas las direcciones salen como caídas** → revisa que Tor esté en marcha y bien configurado en tu equipo.
  El README lo advierte expresamente.
- **`ModuleNotFoundError` al ejecutar** → faltan las dependencias del archivo `requirements.txt`. Repite la
  instalación dentro del entorno activo.

## Alternativas

Si necesitas **rastrear** páginas de la dark web y seguir sus enlaces, mira la ficha de TorBot. Si lo que buscas es
contenido por palabras clave, Ahmia es un buscador de servicios `.onion`. ONIOFF solo dice si una dirección responde.
