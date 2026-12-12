---
titulo: "Shodan"
descripcion: "Buscador de dispositivos y servicios conectados a internet: qué puertos abre una IP, qué software expone y en qué versión."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Shodan es un **buscador de dispositivos conectados a internet**. Google recorre páginas web; Shodan recorre
direcciones IP y se conecta a sus servicios (web, correo, bases de datos, cámaras, sistemas industriales…) para
guardar lo que cada uno responde. A esa respuesta se le llama **banner**: un pequeño saludo con datos como el
programa, su versión o el nombre del servidor.

En una investigación sirve para:

- Ver qué **puertos abiertos** y servicios tiene una IP sin conectarte tú a ella.
- Descubrir la **superficie expuesta** de una organización: qué máquinas suyas responden desde internet.
- Encontrar equipos con un **programa o versión concretos**, por ejemplo para medir cuántos siguen sin actualizar
  tras una vulnerabilidad.
- Rastrear infraestructura que se repite, como servidores de control de malware.

Es un servicio comercial. Se usa desde la web, desde su API (la interfaz para programas) y desde una herramienta de
terminal oficial, de código abierto, que se instala con Python.

## Instalación

La web no necesita instalación: entra en [shodan.io](https://www.shodan.io). Para sacarle partido tendrás que crear
una cuenta, porque buena parte de las búsquedas y la API la piden.

La herramienta de terminal se instala con `pip`, el instalador de Python. Después, configúrala con la clave de API
que aparece en tu cuenta:

```bash
shodan init TU_CLAVE_API
```

Hay además una extensión oficial para Chrome que muestra lo que Shodan sabe de la web que estás visitando.

## Ejemplo práctico

Shodan tiene un servicio gratuito y sin clave, **InternetDB**, que devuelve un resumen rápido de una IP: puertos
abiertos, software detectado y vulnerabilidades conocidas. Lo probamos con `1.1.1.1`, el DNS público de Cloudflare
(usamos una IP real de una gran empresa porque las IP de ejemplo no aparecen en Shodan):

```bash
curl -s https://internetdb.shodan.io/1.1.1.1 | jq '{ip, ports, cpes, vulns}'
```

Resultado de la prueba:

```json
{
  "ip": "1.1.1.1",
  "ports": [53, 80, 443, 2082, 2087, 2095, 2096, 8880],
  "cpes": ["cpe:/a:cloudflare:cloudflare"],
  "vulns": []
}
```

- `ports`: los puertos que respondieron. El 53 es DNS; el 80 y el 443, web.
- `cpes`: identificadores estándar del software detectado.
- `vulns`: vulnerabilidades conocidas (CVE) asociadas a ese software. Aquí, ninguna.

Con cuenta y clave, la herramienta de terminal da el detalle completo de una IP con `shodan host 1.1.1.1`, y la
web permite búsquedas con **filtros** del tipo `filtro:valor`, como `port:22` o `country:ES`, que se combinan entre
sí. Ojo: desde la terminal o la API, usar un filtro o pedir la segunda página de resultados gasta **créditos de
consulta**, que se renuevan cada mes.

## Requisitos y limitaciones

- Hace falta una cuenta gratuita para buena parte de las funciones. La **membresía** es un pago único que amplía
  la cuenta para siempre; la API con más volumen va por suscripción mensual.
- Estudiantes, profesores y personal de universidades reciben la mejora gratis si se registran con su correo
  académico.
- Lo que muestra es lo que Shodan vio **la última vez** que pasó por esa IP: puede estar desactualizado.
- Ver un servicio expuesto no da permiso para entrar en él. Úsalo para investigar, no para acceder a sistemas
  ajenos.
- La herramienta de terminal necesita Python.

## Errores frecuentes

- **`error: externally-managed-environment` al instalar** → las distribuciones Linux recientes no dejan instalar
  paquetes de Python en el sistema. Usa un entorno virtual (`python3 -m venv`) o `pipx install shodan`.
- **`ModuleNotFoundError: No module named 'pkg_resources'` al ejecutar `shodan`** → la versión 1.31.0 aún depende
  de una pieza que las versiones nuevas de `setuptools` ya no traen. En el mismo entorno, instala
  `pip install "setuptools<81"` (probado con Python 3.14); si usaste `pipx`, `pipx inject shodan "setuptools<81"`.
- **`shodan: command not found`** → cierra y abre la terminal; si sigue igual, la carpeta de `pip` no está en el
  `PATH`.
- **Una búsqueda con filtros da error de créditos** → los filtros consumen créditos de consulta. Revisa los que te
  quedan con `shodan info`.

## Alternativas

Shodan es el buscador de este tipo más conocido y el que tiene más tutoriales, así que es buen punto de partida.
Hay otros buscadores de infraestructura con índices y precios distintos; para un caso serio conviene contrastar
entre varios, porque cada uno ve partes distintas de internet. Si lo que buscas son subdominios de una
organización, empieza por los certificados en crt.sh y usa después Shodan para ver qué hay en esas máquinas.
