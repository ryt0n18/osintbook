---
titulo: "MISP"
descripcion: "Plataforma libre para guardar y compartir indicadores de amenazas entre equipos de seguridad, con su cliente de Python PyMISP."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

MISP (Malware Information Sharing Platform) es una plataforma libre para **guardar, organizar y compartir indicadores de compromiso** (IOC): direcciones IP, dominios, hashes de ficheros o URL que se han visto en un ataque. La usan equipos de respuesta a incidentes, centros de análisis y grupos sectoriales que se pasan información entre sí.

Cada caso es un **evento** y cada dato dentro de él es un **atributo** (una IP, un dominio, un hash…). Los eventos pueden llevar etiquetas de taxonomías como las de MITRE ATT&CK y exportarse a formatos que leen cortafuegos y sistemas SIEM.

En una investigación sirve para ordenar lo que has encontrado sobre una campaña y contrastarlo con lo que otras organizaciones han compartido. Para usar la plataforma completa necesitas una instancia propia o el acceso a la de una comunidad.

## Instalación

MISP es un servidor. Para probarlo, la vía más práctica es Docker, siguiendo la documentación del proyecto. Los pasos de despliegue cambian entre versiones, así que aquí no los copiamos: sigue la guía oficial.

Para escribir scripts contra una instancia existe **PyMISP**, la biblioteca oficial de Python. Se instala con:

```bash
pip3 install pymisp
```

El propio repositorio recomienda usar un entorno virtual (`python3 -m venv`). Lo probamos con Python 3.14 y PyMISP 3.0.0.

## Ejemplo práctico

Este ejemplo no necesita servidor: crea un evento con datos ficticios y muestra sus atributos, para ver cómo se estructura la información antes de enviarla a una instancia real.

```python
from pymisp import MISPEvent

evento = MISPEvent()
evento.info = "Ejemplo: correo de phishing de prueba (datos ficticios)"
evento.distribution = 0
evento.threat_level_id = 2
evento.analysis = 0

evento.add_attribute("domain", "ejemplo.test", comment="Dominio de ejemplo (RFC 6761)")
evento.add_attribute("ip-dst", "192.0.2.10", comment="IP reservada para documentación (RFC 5737)")
evento.add_attribute("url", "https://ejemplo.test/factura.html", comment="URL ficticia")

print("atributos:", len(evento.attributes))
for atributo in evento.attributes:
    print(f"{atributo.type:10} {atributo.value:32} to_ids={atributo.to_ids}")
```

Salida de la prueba:

```text
atributos: 3
domain     ejemplo.test                     to_ids=True
ip-dst     192.0.2.10                       to_ids=True
url        https://ejemplo.test/factura.html to_ids=True
```

Para enviar el evento a un servidor, `PyMISP` necesita la URL de la instancia y una clave de API que generas en tu perfil de usuario. Esa parte no la hemos probado, porque no tenemos instancia.

## Requisitos y limitaciones

- Un servidor MISP necesita un equipo Linux con recursos suficientes y una instalación que lleva tiempo. Para una prueba rápida, PyMISP basta.
- PyMISP necesita Python. Su README indica la versión 3.10 como referencia; nuestra prueba fue con 3.14.
- La clave de API da acceso a todo lo que tu usuario puede ver. No la pegues en scripts que compartas.
- Quién ve cada evento se configura en la propia instancia, con sus reglas de distribución.

## Errores frecuentes

- **`error: externally-managed-environment` al ejecutar `pip3`** → las distribuciones Linux recientes bloquean instalaciones globales de Python. Usa un entorno virtual.
- **`ModuleNotFoundError: No module named 'pymisp'`** → el script se ejecuta con otro Python. Comprueba con `python3 -c "import pymisp"` dentro del mismo entorno.
- **Error de certificado al conectar con la instancia** → el servidor usa un certificado que tu equipo no reconoce. En un servidor de pruebas propio, instala el certificado; no desactives la verificación frente a un servidor ajeno.
- **Error de autenticación con la clave** → la clave es incorrecta o caducada. Genera otra en tu perfil.

## Alternativas

Si solo necesitas consultar IOC sueltos, un servicio como VirusTotal o Pulsedive resuelve el caso sin montar nada. MISP compensa cuando quieres guardar historial, relacionar eventos y compartirlos con otras organizaciones con reglas propias. Para automatizar análisis alrededor de un caso, Cortex e IntelOwl encajan bien con él.
