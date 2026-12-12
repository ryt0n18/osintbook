---
titulo: "DB-IP"
descripcion: "Geolocalización de direcciones IP con una búsqueda web y una API gratuita sin clave: país, región y ciudad estimados de una IP, y bases descargables."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

DB-IP es un servicio que asocia **direcciones IP** con una zona geográfica: país, región y ciudad. Como otras
bases de este tipo, el resultado es una estimación basada en cómo se reparten los bloques de direcciones entre
operadores; no indica la dirección exacta de nadie.

En una investigación sirve para:

- Obtener una **primera pista** del país o la ciudad de una IP que aparece en un registro o en un informe.
- Consultar muchas IP desde un script, usando su API gratuita, para ver a grandes rasgos su distribución.
- Descargar una base de datos y resolver las IP en tu propio equipo, sin consultar un servicio cada vez.

La web permite consultas sueltas. La API gratuita de la versión 2 no pide clave, y hay planes de pago para más
volumen. También ofrece una base **Lite** gratuita, en CSV y en formato MMDB, que se actualiza cada mes.

## Instalación

No hace falta instalar nada para consultar la web. Para usar la API desde la terminal basta con `curl`, que ya
viene en la mayoría de sistemas:

```bash
curl -s https://api.db-ip.com/v2/free/1.1.1.1
```

Si quieres la base Lite para trabajar en local, descárgala desde su página oficial. Es un archivo que puedes leer
con una biblioteca de tu lenguaje que soporte MMDB.

## Ejemplo práctico

Tienes en un informe la IP `1.1.1.1` y quieres una primera aproximación de su ubicación. La usamos como ejemplo
porque es un servicio público conocido, no una persona; las IP de ejemplo reservadas (como `192.0.2.1`) no suelen
aparecer en las bases de geolocalización. Este es el resultado de la prueba:

```bash
curl -s https://api.db-ip.com/v2/free/1.1.1.1
```

```json
{
  "ipAddress": "1.1.1.1",
  "continentCode": "OC",
  "continentName": "Oceania",
  "countryCode": "AU",
  "countryName": "Australia",
  "stateProvCode": "NSW",
  "stateProv": "New South Wales",
  "city": "Sydney"
}
```

Este resultado es un buen recordatorio de los límites de la técnica: la IP `1.1.1.1` pertenece a un servicio que
responde desde muchos lugares del mundo, y la base le asigna una sola ciudad. Trata la ciudad como una estimación y
busca otras pruebas (el contexto del registro, el operador, la hora) antes de sacar conclusiones.

## Requisitos y limitaciones

- La web y la API gratuita no requieren cuenta. Para un uso intensivo hay planes de pago.
- La precisión varía mucho entre países y operadores; en zonas rurales o en redes móviles suele ser peor.
- La base Lite se distribuye bajo licencia **CC BY 4.0**: hay que citar a DB-IP. Si muestras resultados en una web,
  debes enlazar también a DB-IP.com.
- Las IP privadas o de uso reservado no tienen geolocalización real.

## Errores frecuentes

- **La API devuelve un error o deja de responder** → puede que hayas superado el uso gratuito. Espera un rato o
  revisa los límites en su documentación.
- **La ciudad no coincide con lo que esperabas** → recuerda que es una estimación. Compara con otra fuente, como
  MaxMind, antes de dar el dato por bueno.
- **El resultado es un país, pero no una ciudad** → es normal cuando la base no tiene un nivel de detalle mayor
  para ese bloque de direcciones.
- **Quieres consultar en bloque y el script falla** → añade pausas entre peticiones y no repitas consultas que ya
  tienes hechas; guarda los resultados.

## Alternativas

MaxMind GeoIP es la alternativa más conocida, con una demo web y una biblioteca de Python muy usada. Para
resultados fiables en una investigación, compara los dos: a veces coinciden en el país y difieren en la ciudad.
