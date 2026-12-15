---
titulo: "Recon-ng"
descripcion: "Framework de reconocimiento en Python, con consola y módulos que se instalan desde un mercado. Sirve para mapear la huella pública de un dominio."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Recon-ng es un **framework de reconocimiento** escrito en Python. Se maneja desde una consola interactiva, y el trabajo lo hacen **módulos**: cada uno consulta una fuente (DNS, buscadores, servicios con API…) y guarda lo que encuentra en una **base de datos** local, organizada por *workspace*, un espacio de trabajo por investigación.

Su base de datos tiene tablas fijas (dominios, hosts, contactos, direcciones IP…). Eso permite encadenar módulos: uno que devuelve hosts alimenta a otro que los resuelve a IP.

Sirve para:

- Hacer un inventario de **subdominios y hosts** de tu propio dominio o el de tu organización.
- Ver qué direcciones de correo y qué servicios aparecen públicamente asociados a ese dominio.
- Guardar todo en un mismo sitio y exportarlo después.

Es software libre (GPL-3.0). La última versión estable es la 5.1.2, y su repositorio recibió cambios en octubre de 2026.

## Instalación

Necesitas Python 3 y `git`. Los pasos oficiales son clonar el repositorio, instalar las dependencias de `REQUIREMENTS` y lanzar `./recon-ng`. Conviene hacerlo dentro de un entorno virtual de Python para no ensuciar el sistema:

```bash
git clone https://github.com/lanmaster53/recon-ng.git
cd recon-ng
pip install -r REQUIREMENTS
./recon-ng
```

La primera vez que arranca **no trae ningún módulo**: los instalas desde el mercado con `marketplace install`. Recon-ng guarda sus datos en `~/.recon-ng` (módulos, claves de API y espacios de trabajo).

Probado en Linux con Python 3.14.4 y Recon-ng 5.1.2.

## Ejemplo práctico

Caso: quieres saber qué hosts de `example.com` aparecen en una fuente pública, sin tocar el servidor del dominio. Usamos un módulo pasivo que no necesita clave de API. Dentro de la consola de Recon-ng:

```text
[recon-ng][default] > marketplace refresh
[recon-ng][default] > marketplace install recon/domains-hosts/hackertarget
[recon-ng][default] > workspaces create demo
[recon-ng][demo] > db insert domains example.com~
[recon-ng][demo] > modules load recon/domains-hosts/hackertarget
[recon-ng][demo][hackertarget] > run
[recon-ng][demo][hackertarget] > show hosts
```

Salida de la prueba, resumida (12/12/2026):

```text
-----------
EXAMPLE.COM
-----------
[*] Host: example.com
[*] Ip_Address: 172.66.147.243
[*] Host: www.example.com
[*] Ip_Address: 104.20.23.154
[*] 2 total (2 new) hosts found.

| rowid | host            | ip_address     | module       |
| 1     | example.com     | 172.66.147.243 | hackertarget |
| 2     | www.example.com | 104.20.23.154  | hackertarget |
```

Qué hace cada paso:

1. `marketplace refresh` descarga el índice de módulos, y `marketplace install` instala solo el que necesitas.
2. `workspaces create demo` crea un espacio de trabajo aparte para esta investigación.
3. `db insert domains example.com~` añade el dominio de partida a su tabla. La `~` separa los campos; el segundo, las notas, va vacío.
4. `modules load` elige el módulo y `run` lo ejecuta contra los dominios de la tabla.
5. `show hosts` muestra lo guardado. Este módulo consulta el servicio HackerTarget, un tercero, y no el servidor de `example.com`.

## Requisitos y limitaciones

- Python 3 y las dependencias de `REQUIREMENTS`. Algunos módulos piden además sus propios paquetes; la consola te avisa al cargarlos.
- Muchos módulos necesitan la **clave de API** del servicio que consultan. Se guardan con `keys add`.
- Sin conexión a su mercado no puedes instalar módulos.
- Es una herramienta de consola: no dibuja grafos de relaciones.
- Los resultados dependen de la fuente de cada módulo. Contrasta lo importante con otra fuente.

## Errores frecuentes

- **`No modules enabled/installed.`** al arrancar → es lo normal la primera vez. Ejecuta `marketplace refresh` y luego `marketplace install` del módulo que quieras.
- **`Source contains no input.`** al ejecutar un módulo → su tabla de entrada está vacía. Añade el dominio con `db insert domains`, o define la opción `SOURCE` del módulo.
- **`Columns and values length mismatch.`** con `db insert` → faltan campos. Escribe todos los valores separados por `~`, terminando con `~`.
- **Un módulo no devuelve nada** → puede faltarle su clave de API. Revisa con `keys list` y añádela con `keys add`.
- **`error: externally-managed-environment`** al instalar dependencias → tu sistema no deja instalar paquetes globales. Crea un entorno virtual con `python3 -m venv`.

## Alternativas

Recon-ng encaja cuando quieres un flujo de consola reproducible con base de datos propia. Si prefieres lanzar fuentes en lote desde una interfaz web, SpiderFoot es otra opción. Si buscas gráficos de relaciones entre entidades, Maltego es la opción visual.
