---
titulo: "cloud_enum"
descripcion: "Herramienta de terminal que busca recursos públicos con un nombre dado en AWS, Azure y Google Cloud, como buckets de almacenamiento o apps web."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

cloud_enum busca **recursos públicos en la nube** que contengan una palabra clave: buckets de almacenamiento de AWS (S3), contenedores de Azure, bases de Firebase, aplicaciones de Google App Engine o funciones de Google Cloud, entre otros. Genera variantes del nombre que le das (por ejemplo, añadiendo `-dev` o `-backup`) y comprueba cuáles existen y responden.

En una investigación sirve para ver qué **almacenamiento público** usa una organización, algo que a veces queda expuesto por error. Solo consulta si esos recursos existen y son accesibles; el resultado es un inventario de posibles puntos de exposición, no un acceso a los datos.

Es un proyecto de código abierto con licencia MIT, escrito en Python.

## Instalación

Para instalarla con uv (el gestor de paquetes de Python), usa el comando de su documentación:

```bash
uv tool install git+https://github.com/initstring/cloud_enum
```

Sin uv, puedes clonar el repositorio y crear un entorno virtual con `pip`. Así lo probamos para esta ficha, en un entorno aparte, con las dependencias del proyecto (requests, dnspython y requests-futures).

## Ejemplo práctico

Queremos comprobar si existe almacenamiento público con un nombre de prueba. Usamos una palabra clave inventada y un escaneo rápido, que desactiva las variantes automáticas:

```bash
cloud_enum -k osintbook-demo -qs -l resultados.txt
```

Resultado de la prueba (versión 0.9, Linux, 12 de diciembre de 2026): la herramienta recorrió las comprobaciones de AWS, Azure y Google Cloud y no encontró ningún recurso con ese nombre. El fichero `resultados.txt` queda solo con su cabecera.

Con una organización real, el flujo sería: palabras clave del nombre (la marca, el dominio sin extensión, los productos), la ejecución, y después la revisión manual de cada hallazgo antes de sacar conclusiones.

## Requisitos y limitaciones

- Solo busca nombres que puedes deducir o adivinar. Un recurso con un nombre muy distinto no aparece.
- Hace peticiones a los servicios de los proveedores en la nube. Escanear con muchas variantes o muchos hilos puede provocar limitaciones (rate limiting) por parte de esos proveedores.
- Un recurso que existe no es necesariamente accesible: hay que comprobar los permisos, y eso no es lo que hace la herramienta. Revisar permisos sin autorización no es una investigación válida.
- Usa solo con organizaciones y recursos sobre los que tengas autorización, o con datos propios.

## Errores frecuentes

- **`cloud_enum: command not found`** → la carpeta donde uv instala las herramientas no está en tu `PATH`.
- **El escaneo va lento o los proveedores te limitan** → reduce el número de hilos con `-t`. Los proveedores pueden restringir las peticiones masivas.
- **No aparece nada y esperabas resultados** → prueba más palabras clave: el nombre del recurso rara vez coincide con la marca.

## Alternativas

Amass y Subfinder descubren subdominios; si un subdominio apunta a un recurso en la nube, puede tener sentido comprobarlo con cloud_enum. Para ver qué servicios responden en una IP concreta, Shodan y Censys son las opciones de búsqueda pasiva.
