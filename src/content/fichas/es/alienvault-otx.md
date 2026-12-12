---
titulo: "AlienVault OTX"
descripcion: "Plataforma de inteligencia de amenazas con pulsos de indicadores de compromiso (IP, dominios, hashes) y una API para consultarlos desde tus scripts."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

AlienVault OTX (Open Threat Exchange) es una plataforma donde usuarios y empresas comparten **indicadores de
compromiso** (IOC): direcciones IP, dominios, URL, hashes de archivos o reglas YARA asociadas a una amenaza concreta.
Ese conjunto de indicadores relacionados se llama **pulso**.

En una investigación sirve para saber si una IP, un dominio o un archivo aparece en pulsos publicados por otras
personas, y con qué campaña o familia de software malicioso se relaciona. Como es comunitario, cada pulso tiene su
propio autor, fecha y etiquetas: el dato sirve de pista, no de prueba.

Además de la web, ofrece una API para consultar indicadores y descargar pulsos, y un SDK oficial para Python.

## Instalación

Lo habitual es usar la API con el SDK oficial de Python. Se instala con `pip`:

```bash
pip install OTXv2
```

Para la mayoría de las consultas necesitas una cuenta y su **clave de API**. El SDK la recibe al crear el cliente:

```python
from OTXv2 import OTXv2
otx = OTXv2("TU_CLAVE_API")
```

## Ejemplo práctico

Quieres saber si la IP `192.0.2.1` aparece en pulsos de OTX. Esa IP pertenece al rango de documentación
(RFC 5737), así que el resultado es solo un ejemplo del formato de respuesta. La consulta general de un indicador no
necesitó clave en nuestra prueba:

```bash
curl -s https://otx.alienvault.com/api/v1/indicators/IPv4/192.0.2.1/general
```

Salida real de la prueba del 12/12/2026, recortada:

```json
{"indicator": "192.0.2.1", "type": "IPv4", "reputation": 0,
 "pulse_info": {"count": 50, "pulses": [{"name": "Test pulse 2", "...": "..."}]}}
```

- `pulse_info.count`: cuántos pulsos mencionan el indicador. En este caso hay 50 pulsos, creados para pruebas.
- `reputation`: valoración que da OTX. Un 0 indica que no hay una valoración negativa asociada.
- `pulses`: los pulsos concretos. Ábrelos para ver quién los publicó y qué describen.

Con una IP real, la respuesta trae los mismos campos. Lo siguiente es abrir los pulsos que te interesen.

## Requisitos y limitaciones

- Para la API completa necesitas cuenta y clave. Sin clave, algunas consultas no están disponibles.
- Los pulsos los publican personas y organizaciones. Verifica cada uno antes de tomarlo como cierto.
- Un indicador con muchos pulsos no es malicioso por sí mismo: una IP compartida o un dominio muy usado pueden aparecer
  en muchos pulsos.
- Los pulsos públicos los puede ver cualquiera. No incluyas datos personales de terceros en lo que publiques.

## Errores frecuentes

- **La llamada del SDK falla por falta de clave** → pasa la clave al crear el cliente (`OTXv2("TU_CLAVE_API")`). El SDK
  la envía en la cabecera `X-OTX-API-KEY`.
- **Un indicador aparece como malicioso sin motivo claro** → abre los pulsos asociados y revisa su fecha y su autor.
  Un pulso antiguo puede no ser relevante hoy.
- **`pip install` falla con `externally-managed-environment`** → usa un entorno virtual (`python3 -m venv`) en lugar de
  instalar en el sistema.

## Alternativas

Si lo que necesitas es analizar un archivo concreto, **VirusTotal** consulta hashes, URL y dominios en decenas de
motores antivirus. Para orquestar varias fuentes de inteligencia a la vez, **IntelOwl** puede llamar a OTX y a otras
APIs desde un mismo lugar.
