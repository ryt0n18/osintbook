---
titulo: "Photon"
descripcion: "Rastreador de webs para OSINT: recorre un sitio y reúne sus enlaces, archivos, correos y ficheros JavaScript. Libre, de terminal y sin cuenta."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Photon es un programa de terminal que recorre una web enlace a enlace, como haría un buscador, y guarda lo que encuentra: páginas internas y externas, direcciones con parámetros (`pagina.php?id=2`), archivos como PDF o imágenes, correos y cuentas de redes sociales. También localiza los ficheros JavaScript y los caminos (*endpoints*) que aparecen dentro de ellos.

En una investigación sirve sobre todo para inventariar lo que una web muestra al público. Si administras un sitio, te dice qué está a la vista de cualquiera: ficheros olvidados, correos publicados o claves que se hayan colado en el código. Por eso su uso más sano es sobre sitios propios o de los que tienes autorización.

Photon no busca por sí mismo en bases de datos externas. Puede, eso sí, tomar como punto de partida las URL que archive.org guarda de esa web (opción `--wayback`).

## Instalación

Necesitas Python 3 y Git. Clona el repositorio, entra en la carpeta e instala sus dependencias desde el fichero `requirements.txt`:

```bash
git clone https://github.com/s0md3v/Photon.git
cd Photon
pip install -r requirements.txt
```

Para ver todas las opciones, ejecuta `python3 photon.py -h`. En Windows, el intérprete suele llamarse `python` en vez de `python3`.

Si tu sistema no te deja instalar paquetes de Python fuera de un entorno aislado, crea uno antes con `python3 -m venv photon-venv` y actívalo. También hay una imagen de Docker: dentro de la carpeta clonada, `docker build -t photon .` y luego `docker run -it --name photon photon:latest -u <URL>`.

## Ejemplo práctico

Imagina que quieres revisar qué enlaces y ficheros publica la web de tu proyecto, `ejemplo.test`. Empiezas por la primera página y solo un nivel de profundidad, con dos hilos, sin retardo y guardando el resultado en JSON:

```bash
python3 photon.py -u https://ejemplo.test -l 1 -t 2 -d 0 --timeout 10 -e json -o revision --only-urls
```

Para la prueba de esta ficha usamos `example.com`, que es un dominio reservado para documentación. Probado en Linux con Python 3.14 y la rama principal del repositorio (la pantalla de inicio muestra la versión 1.3.2). Salida resumida:

```text
[~] Level 1: 1 URLs
[+] Internal: 1
[!] Total requests made: 2
[+] Results saved in revision directory
```

El fichero `exported.json` de esa carpeta recoge una lista por categoría. En la prueba, la única URL interna encontrada fue la de la propia página (recorte del fichero):

```json
{
    "files": [],
    "intel": [],
    "internal": [
        "https://example.com"
    ],
    "keys": [],
    "scripts": []
}
```

Con una web de verdad, cambia `-l` para bajar más niveles y revisa los resultados de cada categoría. Cuanto mayor sea el nivel, más páginas pides al servidor: sube `-d` para espaciar las peticiones y baja `-t` si notas que la web se ralentiza.

## Requisitos y limitaciones

- Python 3 y las dependencias de `requirements.txt` (la librería `requests`, entre ellas).
- Solo ve lo que cualquier visitante sin iniciar sesión puede ver. Lo que hay detrás de un acceso no aparece, salvo que le pases tus propias cookies con la opción `-c`.
- Las webs que cargan casi todo con JavaScript dejan escapar parte del contenido, porque Photon lee el HTML que recibe, no lo que el navegador construye después.
- Es un rastreador: genera muchas peticiones. Úsalo con control de ritmo y solo en sitios que administres o tengas permiso para revisar.
- La última versión publicada como *release* es de 2019 (la 1.3.0), pero el repositorio sigue recibiendo cambios: el último es de diciembre de 2026.

## Errores frecuentes

- **`ModuleNotFoundError: No module named 'requests'`** → las dependencias no están instaladas en el Python que usas. Ejecuta `pip install -r requirements.txt` con ese mismo intérprete.
- **`error: externally-managed-environment` al instalar** → el sistema protege su Python. Usa un entorno virtual (`python3 -m venv`) y ejecuta el `pip` desde dentro.
- **`SyntaxWarning: "\/" is an invalid escape sequence`** al arrancar → aviso del código del banner en Python reciente. No impide el funcionamiento; lo vimos en la prueba y el análisis siguió con normalidad.
- **Solo aparece la página de inicio** → sube el nivel con `-l` o revisa si la web carga sus enlaces con JavaScript. Si la web exige sesión, prueba con `-c`.
- **La web responde con errores o bloquea** → reduce los hilos (`-t`) y añade un retardo entre peticiones (`-d`).

## Alternativas

SpiderFoot automatiza consultas a muchas fuentes externas a partir de un dominio, una IP o un correo; sirve cuando el objetivo es lo que se sabe *de fuera* de la organización. theHarvester reúne subdominios, correos y hosts desde fuentes públicas. Photon es la opción cuando lo que buscas está en la propia web que analizas: sus enlaces, sus ficheros y su código publicado.
