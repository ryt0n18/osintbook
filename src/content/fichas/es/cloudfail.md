---
titulo: "CloudFail"
descripcion: "Busca la IP real del servidor detrás de Cloudflare. Sirve para comprobar si la IP de origen de tu propio sitio está expuesta y así protegerla."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

CloudFail es una herramienta de línea de comandos que intenta averiguar la **IP real del servidor** de un sitio que
usa Cloudflare. Cuando un sitio está detrás de Cloudflare, el visitante ve las IP de Cloudflare, y la IP del servidor
de origen queda oculta. Si esa IP se filtra, cualquiera puede llegar al servidor saltándose la protección.

Para buscarla, la herramienta combina tres comprobaciones: consulta registros DNS antiguos a través de DNSDumpster,
revisa una base de datos de direcciones de Crimeflare y recorre unos 2500 subdominios comunes. Su autor la describe
como una herramienta de reconocimiento, y su propio README advierte de que no garantiza resultados.

Su uso legítimo es **comprobar tu propio sitio**: si la IP de origen aparece, sabes que hay que cerrarla. El riesgo
está en el mismo dato: quien encuentra el origen de un sitio ajeno puede atacarlo directamente. El README pide no
usarla sin autorización del responsable de la red. Aquí se describe solo para auditar sitios propios.

Una advertencia sobre la fuente: la parte de la base de Crimeflare depende de un sitio que hoy ya no presta ese
servicio. Crimeflare.com muestra contenido ajeno, así que sus resultados no son fiables.

## Instalación

Los pasos son los del README: instala `pip3` y después las dependencias.

```bash
sudo apt-get install python3-pip
pip3 install -r requirements.txt
```

En nuestra prueba (Ubuntu, Python 3.14), las versiones fijadas en `requirements.txt` no arrancaban: `urllib3 1.24.2`
falla con esa versión de Python. Instalamos `requests`, `urllib3`, `beautifulsoup4`, `colorama` y `dnspython` sin fijar
versión, en un entorno virtual, y la herramienta arrancó. Con `python3 cloudfail.py --help` compruebas que responde.
La versión que aparece en el banner es la 1.0.5.

## Ejemplo práctico

Quieres comprobar si la IP del servidor de tu propio sitio sigue expuesta. Sustituye `ejemplo.test` por tu dominio:

1. Comprueba que el dominio resuelve a IP de Cloudflare, no a la de tu servidor.
2. Ejecuta la herramienta contra tu dominio:

```bash
python3 cloudfail.py --target ejemplo.test
```

3. Si aparece una IP que no pertenece a Cloudflare, mira si responde a tu dominio. Si responde, esa IP está expuesta.
4. Corrígelo: limita el cortafuegos del servidor a los rangos de IP que publica Cloudflare y revisa los registros DNS
   que no pasan por Cloudflare, porque pueden revelar la IP real.

Esta ficha no muestra resultados de ningún sitio: no se ejecuta contra dominios ajenos.

## Requisitos y limitaciones

- Python 3 y las dependencias de `requirements.txt`. No necesita cuenta, pero depende de servicios de terceros, como
  DNSDumpster.
- Su propio README dice que no garantiza resultados. Que no aparezca nada no demuestra que tu origen esté protegido.
- La base de datos de Crimeflare puede estar vacía o desactualizada. La opción `-u` la actualiza, pero descarga desde
  un servidor que no es el sitio original.
- El proyecto no tiene versiones publicadas y su último cambio es de marzo de 2024.

## Errores frecuentes

- **Error de `urllib3` o de `six` al ejecutarla** → instala las versiones actuales de `requests` y `urllib3`, como en la
  prueba de arriba, en lugar de las fijadas.
- **No encuentra nada** → no es prueba de que estés a salvo. Revisa el origen con otros métodos, como los registros DNS
  históricos de tu dominio.
- **Resultados que no son de tu sitio** → si una IP no responde al Host de tu dominio, probablemente no sea tu origen.

## Alternativas

Censys y Shodan buscan servicios expuestos en internet a partir de sus propios escaneos, sin depender de la base de
Crimeflare. Úsalas para comprobar tu propia infraestructura y contrasta siempre varios resultados.
