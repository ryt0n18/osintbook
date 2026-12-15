---
titulo: "MaxMind GeoIP"
descripcion: "Geolocalización de direcciones IP: estima país, ciudad y operador de una IP con demo web gratuita, bases de datos y biblioteca para Python."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

MaxMind es una empresa que vende bases de datos de **geolocalización de IP**: a partir de una dirección IP
devuelven una estimación del país, la región, la ciudad, las coordenadas aproximadas, el operador (ISP) y el tipo
de conexión. No dicen dónde está una persona; dicen en qué zona tiene registrada su conexión un bloque de
direcciones, y eso cambia con el tiempo y con el operador.

Para una investigación sirve para:

- Tener una **primera aproximación** del origen de una IP que aparece en un registro, un correo o un informe.
- Comprobar si varias IP pertenecen al mismo operador o a la misma zona.
- Enriquecer una lista de direcciones con datos geográficos en una hoja o un script.

La empresa ofrece una **demo web** para consultas sueltas, una base de datos **GeoLite** gratuita (con cuenta) y
productos de pago más precisos. El código para leer las bases se publica en Python y otros lenguajes.

## Instalación

La demo no necesita instalar nada: entra en la web de MaxMind, abre la demo de GeoIP y escribe las IP (hasta 25
por consulta, separadas por espacios o comas).

Si quieres usar las bases desde un programa, instala la biblioteca oficial de Python:

```bash
pip install geoip2
```

Para leer datos locales necesitas además un archivo de base de datos (`.mmdb`). Las versiones gratuitas se
descargan desde la cuenta de MaxMind, que exige crear una cuenta y generar una **clave de licencia**.

## Ejemplo práctico

Imagina que un registro de acceso muestra la IP `81.2.69.142` y quieres saber de qué zona parece venir. Con la
biblioteca y una base de datos, el código sería este:

```python
import geoip2.database

with geoip2.database.Reader("GeoLite2-City.mmdb") as lector:
    respuesta = lector.city("81.2.69.142")
    print(respuesta.country.iso_code, respuesta.country.name, respuesta.city.name)
```

Para este ejemplo hemos ejecutado la misma consulta con la base de **prueba** que MaxMind publica en su
repositorio oficial, no con una base real. Salida obtenida:

```
81.2.69.142 GB United Kingdom London 51.5142 -0.0931
2001:218:: JP Japan None 35.68536 139.75309
```

La segunda IP es IPv6 y la base de prueba no tiene ciudad para ella, por eso sale `None`. Con una base de datos
real verás más campos, como el radio de precisión de las coordenadas.

## Requisitos y limitaciones

- La demo web es gratuita. Las bases **GeoLite** requieren cuenta y clave de licencia; según la propia web de
  MaxMind, las cuentas gratuitas tienen límites diarios de descargas y de consultas.
- Un resultado de geolocalización es una **estimación**. Una IP puede aparecer en otra ciudad, o en otro país, si
  el operador usa servidores lejos de los usuarios. Las IP de anycast, que responden desde muchos lugares a la
  vez, no reciben geolocalización.
- Los datos de GeoLite son menos precisos que los de los productos de pago.
- La biblioteca necesita Python instalado.

## Errores frecuentes

- **El programa no encuentra la base de datos** → revisa la ruta del archivo `.mmdb`. Usa una ruta absoluta si
  ejecutas el programa desde otra carpeta.
- **Una IP no aparece** → la base no tiene datos para esa dirección. Es normal en IP privadas (como `192.168.x.x`) o
  en bloques poco asignados; prueba con otra fuente.
- **El resultado no coincide con lo que esperabas** → recuerda que es una aproximación del operador, no la
  dirección física. Contrasta con otras fuentes antes de sacar conclusiones.
- **`pip install geoip2` falla por el entorno de Python** → usa un entorno virtual (`python3 -m venv`) en lugar de
  instalar en el sistema.

## Alternativas

Si solo necesitas consultar una o dos IP, la demo de MaxMind o la búsqueda gratuita de DB-IP bastan. Para
volúmenes grandes o para integrar la geolocalización en un sistema, conviene una base local y comparar dos
fuentes distintas, porque cada una acierta en zonas diferentes.
