---
titulo: "urlDNA"
descripcion: "Análisis de una URL: qué muestra la página, su contenido y sus metadatos, con búsquedas propias y acceso por API."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

urlDNA es un servicio web que analiza una dirección y devuelve un informe sobre la página: su contenido, sus
metadatos y una captura en el momento del análisis. Lo usan sobre todo equipos de seguridad para revisar enlaces
sospechosos sin abrirlos en su navegador.

En una investigación sirve para:

- Comprobar si un enlace imita a un banco, una tienda o una marca conocida (lo habitual en el *phishing*).
- Guardar la apariencia de una página en una fecha concreta, por si cambia o desaparece después.
- Buscar otros análisis que compartan rasgos, con su lenguaje de consulta propio.

Según su documentación oficial, permite crear un análisis de una URL, buscar entre análisis anteriores, consultar
resultados, elegir el dispositivo y el navegador con los que se visita la página, y hacer una comprobación rápida
que responde «limpia» o «maliciosa» (esta última función está en beta).

## Instalación

El servicio se usa con una cuenta y una **clave de API**. Desde Python, la forma oficial de usarlo es la biblioteca
del propio proyecto, que se instala con `pip`:

```bash
pip install urldna
```

Después, crea la cuenta en urlDNA, copia la clave que te da y úsala en tu código sin escribirla en archivos que
compartas. Lo instalamos en Linux con Python 3.14: la versión 0.0.21 se instala y se importa sin errores.

## Ejemplo práctico

Supón que recibes un correo que dice ser de tu banco y el enlace apunta a `example.com`, un dominio reservado que
usamos aquí solo como ejemplo. Lo analizas con la biblioteca:

```python
from urldna import UrlDNA

cliente = UrlDNA("TU_CLAVE_API")
escaneo = cliente.create_scan("https://example.com")
print(escaneo.scan.id)
```

Con el identificador que devuelve, consultas el resultado desde la web o con la función de consulta de escaneos de
la biblioteca. Para buscar después otros análisis del mismo dominio, la documentación usa una consulta como
`domain LIKE example.com`.

Este ejemplo no muestra salida porque necesita una clave de API.

## Requisitos y limitaciones

- Hace falta cuenta y clave de API. Los planes, sus límites y sus precios los fija el servicio: consulta su web
  antes de contar con un volumen concreto.
- La comprobación «limpia o maliciosa» está en beta.
- El resultado describe la página tal como estaba al analizarla. Una web puede mostrar contenido distinto según
  el dispositivo o el momento.
- Un análisis no sustituye la comprobación de otras fuentes: contrasta el resultado con otras herramientas.

## Errores frecuentes

- **`externally-managed-environment` al ejecutar `pip`** → las distribuciones Linux recientes no dejan instalar
  paquetes en el sistema. Usa un entorno virtual: `python3 -m venv entorno` y luego `entorno/bin/pip install urldna`.
- **La clave no se acepta** → comprueba que la has copiado entera y que sigue activa en tu cuenta.
- **Una búsqueda no devuelve nada** → revisa la sintaxis del lenguaje de consulta y prueba con el dominio sin
  `https://` delante.
- **Dos análisis de la misma web no coinciden** → es normal si la página cambia o muestra contenido según quién
  la visite. Compara las fechas de los análisis.

## Alternativas

urlscan.io y VirusTotal también analizan direcciones, cada uno con su propio índice y su forma de presentar los
resultados. Para una comprobación seria, contrasta varios. Si lo que buscas es quién registró un dominio, usa
Who.is en lugar de un analizador de páginas.
