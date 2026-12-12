---
titulo: "Subfinder"
descripcion: "Enumera subdominios de un dominio consultando fuentes públicas, sin enviar tráfico a sus servidores. Herramienta de línea de comandos de código abierto."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Subfinder es una herramienta de terminal que busca **subdominios** de un dominio, por ejemplo las direcciones `correo.ejemplo.test` o `intranet.ejemplo.test` que cuelgan de `ejemplo.test`. Lo hace con búsquedas **pasivas**: pregunta a bases de datos y servicios de terceros que ya tienen esa información (certificados emitidos, históricos de DNS, buscadores) y no envía peticiones a los servidores de la organización.

En una investigación sirve para dibujar la **superficie** de una organización: cuántos nombres usa, qué servicios tiene publicados y en qué zonas nuevas puede estar. Es el paso previo a comprobar cuáles de esos nombres responden de verdad, con herramientas como Nmap o Shodan.

Es un proyecto de ProjectDiscovery con licencia MIT. Se distribuye como binario y se instala con el compilador de Go.

## Instalación

El repositorio indica que hace falta **Go 1.26** para instalarla con este comando:

```bash
go install -v github.com/projectdiscovery/subfinder/v2/cmd/subfinder@latest
```

Los ejecutables quedan en la carpeta `bin` de tu Go (la que muestra `go env GOPATH`). Si no quieres instalar Go, en la página de releases del repositorio hay binarios ya compilados.

Algunas fuentes piden una clave de API. No es obligatoria, pero sin ellas se consultan menos fuentes y se encuentran menos nombres. Las claves se guardan en el fichero de configuración que la herramienta crea la primera vez, en `~/.config/subfinder`.

## Ejemplo práctico

Queremos la lista de subdominios de `example.com`, un dominio reservado para documentación. Con `-silent` solo salen los nombres, y con `-o` se guardan en un fichero:

```bash
subfinder -d example.com -silent -o subdominios.txt
wc -l subdominios.txt
```

Resultado de la prueba (versión 2.17.0, Linux, sin claves de API):

```
25524 subdominios.txt
vds5400.example.com
alexpigs312.example.com
jxiang866243.example.com
```

La cifra enseña la lección principal: las fuentes pasivas devuelven **lo que han visto**, no lo que existe hoy. Esos nombres aparecen bajo un dominio que no administra nadie que conozcamos, así que la herramienta no distingue lo real de lo residual. Antes de dar un subdominio por bueno, comprueba que resuelve y que pertenece a la organización (por ejemplo, con el DNS y los certificados que muestra crt.sh).

## Requisitos y limitaciones

- Necesitas Go 1.26 para la instalación con `go install`, o un binario de la página de releases.
- Sin claves de API, algunas fuentes no devuelven resultados. Las fuentes que usa se pueden listar con `subfinder -ls`.
- El resultado es **pasivo**: que un nombre aparezca no significa que el servidor exista ni que responda.
- Los resultados pueden incluir nombres antiguos o ajenos. Hay que verificarlos antes de usarlos.

## Errores frecuentes

- **`go: command not found` o error de versión de Go** → instala Go 1.26 o usa el binario de la página de releases.
- **`subfinder: command not found`** → la carpeta `bin` de Go no está en tu `PATH`. Añádela al perfil de la terminal.
- **Pocos resultados** → revisa la configuración de claves de API en `~/.config/subfinder`; sin ellas, muchas fuentes no responden.

## Alternativas

Amass también hace enumeración pasiva y tiene además un modo activo, que sí toca al objetivo; si solo quieres la parte pasiva, Subfinder es más ligera. Para ver qué certificados se han emitido para un dominio, crt.sh es una fuente complementaria.
