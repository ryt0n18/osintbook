---
titulo: "Unfurl"
descripcion: "Desglosa una URL en sus partes y muestra qué lleva dentro: fechas, identificadores y términos de búsqueda. Código abierto, en Python y con salida visual."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Unfurl toma una dirección web y la descompone en un grafo: separa el dominio, la ruta y cada parámetro, y saca de cada
pieza toda la información que puede. Si un parámetro es una marca de tiempo, lo convierte en fecha. Si es un
identificador de una red social o de un buscador, lo explica. El resultado enseña cada paso, así que se ve de dónde
sale cada dato.

Sirve para:

- Entender una URL larga, como la de un enlace de correo o de una red social.
- Recuperar fechas e identificadores escondidos en enlaces que hayas recogido durante una investigación.
- Aprender cómo se construyen las direcciones de las plataformas.

## Instalación

Necesitas Python 3.11 o superior. Con el gestor de paquetes de Python:

```bash
pip install dfir-unfurl[all]
```

Después, ejecuta `unfurl` con la URL entre comillas simples (el `&` la partiría si no):

```bash
unfurl 'https://www.google.com/search?q=osintbook_demo&page=2'
```

El paquete incluye también una aplicación web local, `unfurl_app`, que se abre en `localhost:5000`. El autor ofrece una
versión en línea en dfir.blog/unfurl.

## Ejemplo práctico

Recibes un enlace de búsqueda con varios parámetros y quieres saber qué contiene. Usamos un término ficticio,
`osintbook_demo`. Salida real de la prueba (versión 20261124, en Linux):

```text
[1] https://www.google.com/search?q=osintbook_demo&page=2
 ├─(u)─[2] Scheme: https
 ├─(u)─[3] www.google.com
 |  ├─(u)─[6] Subdomain: www
 |  ├─(u)─[7] Domain Name: google.com
 |  |  ├─(u)─[12] Domain is on list of known Google domains
 |  |  └─(u)─[13] Domain is extremely popular (found in "Top 1000" lists)
 |  └─(u)─[8] TLD: com
 ├─(u)─[4] /search
 |  └─(u)─[9] 1: search
 └─(u)─[5] q=osintbook_demo&page=2
    ├─(u)─[10] q: osintbook_demo
    |  └─(G)─[14] Search Query: osintbook_demo
    └─(u)─[11] page: 2
```

La línea `Search Query` muestra el término buscado, y `page: 2` indica que es la segunda página de resultados. Unfurl
analiza la dirección; no abre la página.

## Requisitos y limitaciones

- Python 3.11 o superior. La versión local necesita el paquete con sus extras.
- Analiza lo que contiene la URL, no visita la página. Lo que no está en el enlace no aparece.
- Cubre muchas plataformas, pero no todas. Algunos parámetros salen sin interpretar.
- La versión en línea procesa la URL en otro servidor. Para enlaces con datos personales, usa la versión local.

## Errores frecuentes

- **`unfurl: command not found`** → el paquete no está en el entorno que tienes activo. Instálalo en el mismo Python que
  usas para ejecutarlo.
- **La URL se corta a mitad** → el `&` del shell separa el comando. Pon la URL entre comillas simples.
- **Falla la instalación** → comprueba con `python --version` que tienes Python 3.11 o superior.

## Alternativas

CyberChef sirve para decodificar y transformar datos en general, y también puede descomponer una URL, con menos detalle
que Unfurl.
