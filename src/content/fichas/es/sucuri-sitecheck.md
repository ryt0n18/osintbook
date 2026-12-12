---
titulo: "Sucuri SiteCheck"
descripcion: "Escáner gratuito de Sucuri que revisa desde fuera un sitio web en busca de malware, presencia en listas negras y cabeceras de seguridad."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

SiteCheck es un escáner gratuito de Sucuri. Le das una URL y el servicio visita el sitio desde fuera, como lo haría un navegador, y busca código malicioso visible, presencia en listas negras de buscadores y proveedores de seguridad, software desactualizado y cabeceras de seguridad que faltan.

En una investigación sirve para hacer una primera comprobación de un sitio antes de visitarlo o de citarlo, y para revisar sitios de tu propia organización.

## Instalación

No hay software ni cuenta. Se usa en `https://sitecheck.sucuri.net/`, escribiendo la URL y pulsando el botón de escaneo. También se puede llamar directamente con el parámetro `scan`, que es lo que hacemos en el ejemplo.

## Ejemplo práctico

Escaneamos el dominio reservado `example.com`:

```bash
curl -s "https://sitecheck.sucuri.net/?scan=example.com"
```

La respuesta es un JSON. Este es un extracto de la salida real del 12 de diciembre de 2026, recortado:

```json
{
  "SCAN": {
    "DOMAIN": ["example.com"],
    "IP": ["104.20.23.154"],
    "CDN": ["CloudFlare"]
  },
  "BLACKLIST": {
    "INFO": [
      ["Domain clean by Google Safe Browsing: example.com", "..."],
      ["Domain clean by URLHaus: example.com", "..."]
    ]
  },
  "RECOMMENDATIONS": [
    ["Security Header: X-Frame-Options", "..."]
  ]
}
```

Lectura: cada proveedor de listas negras indica si el dominio está limpio, y en `RECOMMENDATIONS` aparecen las cabeceras de seguridad que faltan. Que el escáner no encuentre nada no significa que el sitio esté libre de problemas; solo que no los ha visto desde fuera.

## Requisitos y limitaciones

- Gratuito y sin cuenta.
- Es un escaneo remoto: revisa lo que se ve desde fuera. No analiza los ficheros del servidor ni la base de datos. Sucuri avisa de que los escáneres remotos tienen acceso limitado y de que los resultados no están garantizados.
- Para una revisión a fondo a nivel de fichero, Sucuri ofrece su plataforma de pago.
- Un resultado limpio no garantiza que el sitio esté libre de puertas traseras o de contenido inyectado que solo aparece en ciertas condiciones.

## Errores frecuentes

- **El resultado dice que el escáner tuvo acceso limitado** → no pudo analizar todo. Es una limitación del escaneo remoto y no implica que el sitio tenga un fallo concreto.
- **Respuesta vacía o error de formato** → comprueba que escribiste el dominio sin espacios ni barras finales extra. Para una URL completa, incluye `https://`.
- **Sitio con lista negra detectada** → revisa la fuente que lo señala antes de actuar. Si es tu sitio, Sucuri ofrece guías de limpieza y de retirada de listas.

## Alternativas

URLVoid compara un dominio con decenas de listas de reputación, pero no revisa el contenido de la página. VirusTotal y urlscan.io analizan la página y guardan capturas, así que sirven de complemento cuando SiteCheck no basta.
