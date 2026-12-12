---
titulo: "IntelOwl"
descripcion: "Plataforma de código abierto que analiza dominios, IP, URL, hashes y archivos con decenas de servicios a la vez. Se despliega con Docker."
actualizada: 2026-12-05
---

## Qué es y para qué sirve

IntelOwl es una plataforma que **lanza muchos análisis a la vez sobre un mismo dato** y junta los resultados en un solo informe. Le das un observable (un dominio, una IP, una URL, un hash o un archivo) y lo pasa por sus analizadores: consultas DNS, WHOIS, listas de bloqueo, servicios de reputación y otros.

Usos en una investigación:

- Revisar de un vistazo un dominio o una IP que aparece en un correo de phishing.
- Analizar un archivo sospechoso con varios motores sin subirlo a mano a cada web.
- Automatizar consultas desde tus propios scripts gracias a su API (una interfaz para que los programas hablen entre sí).

El proyecto nació en 2019 y su desarrollo lo lleva la empresa italiana **Certego**, que desde la versión 6.8.0 es la única responsable, según el [repositorio oficial](https://github.com/intelowlproject/IntelOwl). Es software libre con licencia AGPL-3.0. No hace falta cuenta externa, pero muchos analizadores piden la clave de API del servicio que consultan.

## Instalación

El único método oficial es **Docker con Docker Compose**: la plataforma tiene varias piezas (web, base de datos, colas de tareas) y Docker las levanta juntas. Necesitas Linux (las distribuciones basadas en Debian están soportadas; Windows no), `docker` 19.03 o superior, Docker Compose 2.3.4 o superior y `bash` 4 o superior.

Para probarla basta con 2 CPU, 4 GB de RAM y 20 GB de disco. Para un uso intensivo, la documentación habla de 8 CPU, 16 GB y 80 GB.

El script de inicio prepara los archivos de configuración y después arrancas el modo de producción. El último paso crea tu usuario administrador. Cuando termine, abre `http://localhost/login` en el navegador. Para comprobar que los contenedores están en marcha:

```bash
sudo docker ps --filter name=intelowl
```

Los analizadores opcionales vienen apagados. Actívalos y pon sus claves de API desde la sección de configuración de plugins de la interfaz. Para detenerlo todo, usa `./start prod down`.

## Ejemplo práctico

Queremos saber qué devuelve una consulta DNS sobre `example.com` sin abrir la interfaz web, desde la terminal y con el cliente oficial `pyintelowl`.

```bash
pip install pyintelowl
pyintelowl config set -k TU_CLAVE_API -u "http://localhost:80"
pyintelowl analyse observable example.com -al Classic_DNS -t CLEAR -p
```

Salida orientativa (reconstruida a partir del código del cliente, no de una ejecución real; el número de trabajo es de ejemplo):

```text
Requesting analysis..
    observable: example.com
    analyzers: ['Classic_DNS']
    connectors: none
    tags: []

Polling finished.
Execute pyintelowl jobs view 1 to view the result
```

Cómo leerlo:

- Cada análisis crea un **trabajo (job) con un número**. Con `pyintelowl jobs view` y ese número ves el informe completo, igual que en la web.
- `-al` elige los analizadores separados por comas; si lo quitas, se lanzan todos los que estén configurados.
- `-t` fija el nivel TLP, una etiqueta que indica con quién se puede compartir el dato (CLEAR, GREEN, AMBER o RED).
- Si ya existía un análisis igual, la herramienta te avisa y no repite. Usa `--check force-new` para forzar uno nuevo.

La clave de API (un token) la creas en la sección «API Access/Sessions» de la interfaz web. Las peticiones directas a la API llevan la cabecera `Authorization: Token` seguida de esa clave.

## Requisitos y limitaciones

- Necesita un servidor Linux con Docker y recursos suficientes. No es una herramienta para instalar en un portátil sin más.
- **La calidad del resultado depende de los analizadores que actives** y de las claves de API que tengas. Muchos servicios tienen planes gratuitos con límites de consultas.
- No investiga personas: trabaja con indicadores técnicos (dominios, IP, archivos).
- Algunos analizadores envían el dato a servicios externos. Ten cuidado con lo que subes si el caso es confidencial.
- Mantenerla actualizada exige seguir las notas de cada versión, porque hay cambios que rompen la configuración.

## Errores frecuentes

- La web devuelve errores 500 justo después de arrancar → Es normal mientras se aplican las migraciones de la base de datos. Espera unos minutos y recarga.
- Un analizador falla sin motivo aparente → Suele faltar su clave de API o estar desactivado. Revísalo en la configuración de plugins.
- El script de inicio no funciona → Comprueba las versiones de `docker`, Compose y `bash`; con versiones antiguas falla.
- El cliente devuelve errores de autenticación → La URL o la clave guardadas con `pyintelowl config set` no son correctas. Vuelve a configurarlas.

## Alternativas

IntelOwl conviene cuando quieres un único punto de entrada para muchos servicios de análisis y puedes mantener un servidor. Cortex hace un trabajo parecido y encaja mejor si ya usas TheHive para gestionar incidentes. Si solo necesitas revisar un indicador de vez en cuando, una web como VirusTotal te da una respuesta rápida sin instalar nada, aunque sin control sobre los datos que compartes.
