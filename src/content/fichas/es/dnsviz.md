---
titulo: "DNSViz"
descripcion: "Analiza y dibuja la configuración DNS y DNSSEC de un dominio: cadena de confianza, servidores y errores. Gratis en la web y en la terminal."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

DNSViz es un conjunto de herramientas para analizar y visualizar cómo está configurado el DNS de un dominio y, sobre todo, su firma **DNSSEC**. DNSSEC añade firmas criptográficas a las respuestas DNS para que nadie pueda alterarlas por el camino. Cuando alguna firma de esa cadena falla, los resolutores que validan DNSSEC pueden dejar el dominio sin resolver. DNSViz dibuja la cadena de confianza desde la zona raíz hasta el dominio y marca los errores que encuentra.

En una investigación sirve para entender cómo está montado el DNS de una organización: qué servidores de nombres usa, si firma sus zonas y qué registros expone. También es útil para revisar tu propio dominio antes y después de cambiar algo.

Hay que tener en cuenta que el análisis es activo. DNSViz pregunta directamente a los servidores de nombres del dominio, y el administrador puede ver esas consultas en sus registros. No hace falta cuenta para usar la web.

## Instalación

**En la web**, abre [dnsviz.net](https://dnsviz.net), escribe el dominio y espera el análisis. No hay nada que instalar.

**En la terminal** (Linux), con Python 3.9 o posterior:

```bash
pip3 install dnsviz
```

El README del proyecto recomienda hacerlo en un entorno virtual. Instala también `dnspython`, `cryptography` y `pygraphviz`, y este último necesita **Graphviz** en el sistema. Para `dnsviz print` y `dnsviz graph`, Graphviz es imprescindible. En macOS, el README indica que puede instalarse con Homebrew o MacPorts. Existe además una imagen de Docker, `dnsviz/dnsviz`, con la misma herramienta.

## Ejemplo práctico

Queremos analizar el dominio reservado `example.com`. Primero recogemos las respuestas de sus servidores autoritativos y después las evaluamos:

```bash
dnsviz probe -A example.com > example.com.json
dnsviz grok -r example.com.json example.com > example.com.analisis.json
```

- `dnsviz probe` hace las consultas. La opción `-A` pide el análisis desde los servidores autoritativos del dominio, en vez de los resolutores recursivos.
- `dnsviz grok` lee ese JSON y evalúa la cadena de firmas y la configuración de cada servidor.

Los dos comandos devuelven JSON. Si quieres un informe legible, usa `dnsviz print` (requiere Graphviz) o la web de dnsviz.net, que muestra el mismo análisis como gráfico. Aquí no se muestra una salida concreta; estos son los pasos.

## Requisitos y limitaciones

- Python 3.9 o posterior para la versión de línea de comandos. Graphviz para generar informes y gráficos.
- Es una foto del momento: muestra el estado de la zona cuando se consulta, no su historial.
- Solo evalúa lo que se puede consultar desde fuera: una zona con servidores privados no se verá completa.
- Las consultas llegan a los servidores del propio dominio, así que no es una búsqueda pasiva.
- Es software libre con licencia GPLv2. La última versión publicada es la 0.11.2, de octubre de 2026.

## Errores frecuentes

- **`pygraphviz is required, but not installed`** → falta Graphviz en el sistema. Instálalo con tu gestor de paquetes y después `pip3 install pygraphviz`.
- **`dnspython does not appear to be installed`** → instala la dependencia con `pip3 install dnspython`.
- **El JSON de `probe` sale vacío** → repite la consulta con `-A`, como en el ejemplo, y revisa los mensajes de error en pantalla.
- **Avisos `CryptographyDeprecationWarning` sobre DSA** → son avisos de la biblioteca criptográfica. No afectan al análisis.

## Alternativas

Dentro de esta web no hay otra herramienta que analice DNSSEC. Para ampliar la investigación del DNS, dnsdumpster sirve para listar registros y dnstwist para detectar dominios parecidos al tuyo. Esas dos no evalúan firmas: DNSViz es la opción cuando lo que necesitas es comprobar si la configuración de firmas está bien.
