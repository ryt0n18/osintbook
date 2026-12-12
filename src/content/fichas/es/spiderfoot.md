---
titulo: "SpiderFoot"
descripcion: "Automatiza la recogida OSINT: le das un dominio, IP, correo o usuario y más de 200 módulos buscan datos relacionados. Libre, con interfaz web local."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

SpiderFoot es un programa que **automatiza búsquedas OSINT**. Le das un objetivo (un dominio, una IP, un correo, un
nombre de usuario…) y lanza a la vez más de 200 **módulos**: cada uno consulta una fuente distinta (DNS,
certificados, buscadores, listas de bloqueo, servicios con API…). Lo que encuentra un módulo se lo pasa a los demás,
así que un dominio lleva a sus subdominios, estos a sus IP, y así sucesivamente.

En una investigación sirve para:

- Hacer un **primer mapa** de la presencia en internet de un dominio u organización.
- Reunir en un solo sitio datos que, a mano, exigirían visitar decenas de webs.
- Dejar un análisis corriendo y revisar después los resultados, filtrados por tipo de dato.

Es software libre (licencia MIT) y se usa desde una **interfaz web que corre en tu propio equipo** o desde la
terminal. Ojo: la versión de código abierto **no se actualiza desde 2023** (la última versión publicada es la 4.0, de
2022) y la web antigua del proyecto ya redirige a la empresa que compró la versión comercial.

## Instalación

Necesitas Python y `git`. El README oficial ofrece dos vías: descargar la versión 4.0 empaquetada o clonar la rama
principal del repositorio. **En nuestra prueba solo funcionó la segunda**, y con **Python 3.11**:

- La versión 4.0 empaquetada falla al instalar sus dependencias porque pide una PyYAML antigua que ya no se compila.
- Con Python 3.13 o 3.14 falla `lxml`, porque la versión que pide no tiene paquetes precompilados.

Lo más limpio es crear un entorno virtual con Python 3.11, clonar el repositorio e instalar las dependencias dentro
(los comandos aparecen en esta ficha). El último comando arranca la interfaz web en
`http://127.0.0.1:5001`: ábrela en tu navegador.

Probado en Linux con Python 3.11.17 y la rama principal (SpiderFoot 4.0.0).

## Ejemplo práctico

Lanzamos desde la terminal un análisis **pasivo** y pequeño sobre `example.com`, solo con dos módulos: resolución DNS
(`sfp_dnsresolve`) y certificados de crt.sh (`sfp_crt`):

```bash
python3 ./sf.py -s example.com -m sfp_dnsresolve,sfp_crt -q -o tab
```

Salida resumida de la prueba:

```text
Source           Type                          Data
sfp_dnsresolve   IP Address                    172.66.147.243
sfp_dnsresolve   IP Address                    104.20.23.154
sfp_dnsresolve   Internet Name                 www.example.com
sfp_dnsresolve   Internet Name - Unresolved    dev.example.com
sfp_dnsresolve   Internet Name - Unresolved    support.example.com
sfp_crt          SSL Certificate - Raw Data    Subject: CN=example.com …
```

- `Source` es el módulo que encontró el dato y `Type`, qué tipo de dato es.
- **«Unresolved»** son nombres que aparecen en certificados pero que hoy no resuelven en DNS: existieron o están
  reservados, pero no responden.
- En la interfaz web harías lo mismo con **New Scan**: escribes el objetivo y eliges los módulos por caso de uso
  (por ejemplo, solo los pasivos, que no tocan los servidores del objetivo).

## Requisitos y limitaciones

- Python (en la prueba, 3.11) y algo de paciencia con las dependencias.
- **Sin mantenimiento desde 2023**: algunos módulos dependen de servicios que han cambiado o cerrado y pueden fallar
  o no devolver nada.
- Muchos módulos necesitan la **clave de API** del servicio que consultan; sin ellas, los resultados son más pobres.
- Los módulos **activos** (escaneo de puertos, peticiones a la web del objetivo) sí contactan con el objetivo. Elige
  solo pasivos si no quieres dejar rastro.
- Un análisis completo puede tardar horas y generar miles de resultados: empieza con pocos módulos.

## Errores frecuentes

- **`Error: Please make sure the libxml2 and libxslt development packages are installed`** → estás con Python 3.13 o
  superior y `lxml` intenta compilarse. Usa Python 3.11 o instala esas bibliotecas de desarrollo de tu sistema.
- **`AttributeError: 'build_ext' object has no attribute 'cython_sources'`** al instalar la versión 4.0 → es la
  PyYAML antigua que pide esa versión. Clona la rama principal, que pide una PyYAML moderna.
- **`error: externally-managed-environment`** al hacer `pip3 install` → tu Linux no deja instalar paquetes en el
  sistema. Crea antes un entorno virtual (`python3.11 -m venv`).
- **Un módulo no devuelve nada** → le falta su clave de API o el servicio cambió. Revísalo en **Settings**.

## Alternativas

SpiderFoot sigue siendo útil para lanzar muchas consultas de golpe sin pagar, pero ten en cuenta que no se
mantiene. Si prefieres un programa con mantenimiento y gráficos de relaciones, Maltego hace un trabajo parecido con
un plan gratuito limitado. Para tareas concretas, herramientas específicas como crt.sh (subdominios) o Shodan
(puertos y servicios) suelen dar resultados más fiables.
