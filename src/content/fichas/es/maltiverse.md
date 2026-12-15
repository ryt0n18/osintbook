---
titulo: "Maltiverse"
descripcion: "Plataforma de inteligencia de amenazas: consulta si una IP, un dominio o una URL aparece en listas de actividad maliciosa, con su contexto y sus fuentes."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Maltiverse es una plataforma de **inteligencia de amenazas**. Reúne indicadores de compromiso (IoC): direcciones IP, dominios, URLs y hashes de ficheros que han aparecido asociados a actividad maliciosa, como botnets, phishing o distribución de malware. Para cada indicador muestra su clasificación, cuándo se vio por última vez y de qué fuente procede.

En una investigación sirve para **contextualizar** una IP o un dominio que te aparece en un registro: si hay un registro que lo relacione con actividad conocida, qué tipo de actividad es y desde cuándo se ha visto. No dice por sí solo que algo sea malicioso; hay que leer las fuentes.

Es un servicio comercial con un plan gratuito limitado.

## Instalación

No hay nada que instalar. Se usa desde el navegador, en maltiverse.com, con su buscador de IoC. La API tiene su propia documentación y su plan gratuito permite 25 peticiones al día, según su página de planes.

## Ejemplo práctico

Tenemos en un registro la IP `1.1.1.1` y queremos saber si aparece en listas maliciosas. Consultamos la API pública de IP:

```bash
curl -s https://api.maltiverse.com/ip/1.1.1.1
```

Resultado de la prueba (12 de diciembre de 2026), con los campos más útiles:

```
"as_number": "13335"
"country_code": "AU"
"classification": "whitelist"
"blacklist": [
  { "description": "Mirai", "source": "ThreatFox Abuse.ch", "first_seen": "2023-03-07 03:17:38" },
  { "description": "Phishing", "source": "OpenPhish", "first_seen": "2022-05-18 12:42:30" },
  ...
]
```

La lectura correcta: la IP pertenece a un sistema de DNS público, y está clasificada como `whitelist` (lista de confianza). Aun así, aparece en la lista negra de algunas fuentes por **dominios** que usan esa IP, de 2022 y 2023. Un registro en la lista negra no señala a la IP en sí, sino a algo que pasó por ella en un momento concreto. Por eso hay que mirar la fecha y la fuente, no solo si aparece.

## Requisitos y limitaciones

- La web muestra más datos con cuenta. El plan gratuito de la API está limitado a 25 peticiones al día, según su página de planes.
- Los datos son de las fuentes que Maltiverse agrega, con fechas distintas; una entrada antigua puede no reflejar la situación actual.
- Un indicador en una lista no prueba intención maliciosa de un equipo concreto: una IP compartida puede servir a muchos dominios.
- La documentación de la API está en SwaggerHub, un sitio externo.

## Errores frecuentes

- **Una IP aparece como maliciosa y en realidad es de un proveedor grande** → es lo que ocurre con IP compartidas. Revisa qué dominios y fechas hay detrás antes de concluir nada.
- **No encuentras un dominio** → consulta también la IP a la que apunta; a veces los IoC están registrados por dirección.

## Alternativas

VirusTotal también reúne detecciones y relaciones de IP, dominios y ficheros, con su propia API. Shodan aporta el lado de la exposición (qué servicios tiene una IP abiertos), y es complementario: uno dice qué se ha visto malicioso, el otro qué responde hoy.
