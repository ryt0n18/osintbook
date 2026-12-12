---
titulo: "Cortex"
descripcion: "Motor de análisis que pasa IP, dominios, hashes y archivos por cientos de analizadores mediante una API REST. Libre, pensado para equipos de seguridad."
actualizada: 2026-12-05
---

## Qué es y para qué sirve

Cortex es un servidor que **ejecuta analizadores sobre observables** (una IP, un dominio, una URL, un hash o un archivo) y devuelve un informe en JSON. Cada analizador consulta una fuente distinta: servicios de reputación, WHOIS, listas de bloqueo, motores antivirus y muchas más.

Usos en una investigación:

- Enriquecer de forma automática los indicadores de un incidente, por ejemplo las IP que aparecen en los registros de un servidor.
- Lanzar el mismo análisis desde scripts o desde otras herramientas gracias a su API REST (una interfaz web para que los programas se comuniquen).
- Trabajar junto a TheHive, la plataforma de gestión de casos del mismo equipo, que llama a Cortex para analizar los observables de cada caso.

El proyecto existe desde 2017 y hoy lo mantiene **StrangeBee**, la empresa creada por el equipo de TheHive. El código está en el [repositorio oficial](https://github.com/TheHive-Project/Cortex) con licencia AGPL-3.0 y su uso es gratuito. No necesita cuenta externa, aunque muchos analizadores piden la clave de API del servicio que consultan.

## Instalación

Hay dos caminos. En Debian o Ubuntu puedes instalar el paquete `.deb` oficial, pero antes necesitas **Java 11** (la guía usa Amazon Corretto) y **Elasticsearch 8.x**, la base de datos donde Cortex guarda los trabajos. El comando del paquete lleva el número de versión dentro, así que caduca con cada versión nueva: revisa la guía oficial antes de copiarlo.

El otro camino es Docker Compose con los archivos que publica StrangeBee. Es más rápido para probar, porque levanta Cortex y Elasticsearch juntos. En los dos casos Cortex usa Docker para ejecutar los analizadores, así que el servicio necesita acceso al socket de Docker.

La guía recomienda **16 GB de RAM y 8 vCPU** para producción. Cuando arranque, abre `http://localhost:9001` y sigue estos pasos:

1. Pulsa «Update Database» para crear la base de datos.
2. Crea el superadministrador.
3. Crea una organización y un usuario con rol `orgAdmin` para ella.
4. Con ese usuario, activa los analizadores que quieras usar.
5. Crea un usuario con los roles `read, analyze` y genérale una clave de API.

Para comprobar que el servicio responde, con Docker:

```bash
docker compose ps
```

## Ejemplo práctico

Queremos analizar el dominio `example.com` con los analizadores activos para ese tipo de dato, sin pasar por la interfaz web. Primero pedimos la lista de analizadores que admiten dominios, luego lanzamos uno y esperamos el informe.

```bash
curl -H 'Authorization: Bearer API_KEY' 'http://localhost:9001/api/analyzer/type/domain'

curl -XPOST -H 'Authorization: Bearer API_KEY' -H 'Content-Type: application/json' \
  'http://localhost:9001/api/analyzer/ANALYZER_ID/run' \
  -d '{"data":"example.com","dataType":"domain","tlp":0}'

curl -H 'Authorization: Bearer API_KEY' 'http://localhost:9001/api/job/JOB_ID/waitreport?atMost=1minute'
```

Salida orientativa del último comando (estructura del ejemplo de la documentación oficial, valores recortados; no es de una ejecución real):

```text
{
  "id": "JOB_ID",
  "analyzerName": "…",
  "dataType": "domain",
  "data": "example.com",
  "status": "Success",
  "report": {
    "summary": {
      "taxonomies": [
        { "level": "info", "namespace": "…", "predicate": "…", "value": "…" }
      ]
    },
    "full": { … },
    "success": true
  }
}
```

Cómo leerlo:

- `status` indica en qué punto está el trabajo: Waiting, InProgress, Success, Failure o Deleted.
- **`summary.taxonomies` es el resumen corto**: cada entrada tiene un nivel (info, safe, suspicious, malicious) y es lo que muestran TheHive y otras integraciones. El detalle completo está en `full`.
- Cortex guarda en caché los resultados recientes. Si quieres repetir el análisis, añade `?force=1` a la URL de `run`.
- `atMost` fija cuánto espera la llamada antes de responder; acepta valores como `30second` o `1minute`.

## Requisitos y limitaciones

- Un servidor Linux con Java, Elasticsearch y Docker. Es una pieza de infraestructura, no un programa de escritorio.
- **No trae nada analizado por sí mismo**: el valor está en los analizadores que actives y en las claves de API de cada servicio, muchas con límites en sus planes gratuitos.
- La interfaz web sirve para administrar; el trabajo diario se hace por API o desde TheHive.
- Algunos analizadores envían el dato a servicios externos, algo a tener en cuenta con casos confidenciales.
- No está pensado para investigar personas, sino indicadores técnicos.

## Errores frecuentes

- La primera vez la web solo muestra «Update Database» → No es un fallo: hay que pulsarlo para crear los índices en Elasticsearch antes de usar Cortex.
- Los analizadores fallan al ejecutarse → El servicio no tiene permiso sobre el socket de Docker. Revisa que el usuario de Cortex pueda usar Docker.
- La API responde con error de permisos → La clave pertenece a un usuario sin el rol `analyze`. Crea la clave con un usuario de rol `read, analyze`.
- Un análisis devuelve un resultado antiguo → Es la caché de trabajos. Usa `?force=1` para lanzar uno nuevo.

## Alternativas

Cortex encaja si ya trabajas con TheHive o quieres un motor de análisis que se controle solo por API. IntelOwl cubre un terreno parecido, con una interfaz web más completa para lanzar análisis a mano y un instalador basado solo en Docker. Si únicamente necesitas comprobar un indicador de vez en cuando, una web pública como VirusTotal es más rápida, aunque compartes el dato con un tercero.
