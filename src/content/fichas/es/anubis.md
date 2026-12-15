---
titulo: "Anubis"
descripcion: "Herramienta de línea de comandos que enumera subdominios de un dominio combinando varias fuentes públicas y de terceros. Versión beta."
actualizada: 2026-12-15
---

## Qué es y para qué sirve

Anubis es una herramienta de código abierto para enumerar subdominios de un dominio y reunir información básica
sobre ellos. Combina datos de fuentes como HackerTarget, certificados x509, VirusTotal, Google, Shodan, Spyse o
NetCraft. El proyecto indica que está en fase beta.

En una investigación sirve para hacerte una lista inicial de los servicios de una organización: subdominios de
correo, de intranets o de entornos de prueba que se olvidaron públicos. Es un punto de partida. Cada subdominio
debe comprobarse después, y solo sobre dominios que administres o que tengas autorización para revisar.

## Instalación

Anubis requiere Python 3.10 o superior. En Linux, el proyecto indica antes instalar dependencias del sistema
(`python3-pip`, `python3-dev`, `libssl-dev` y `libffi-dev` en Debian y Ubuntu). Después:

```bash
pip3 install anubis-netsec
```

La documentación oficial, con la instalación desde el código fuente, está en
[github.com/jonluca/Anubis](https://github.com/jonluca/Anubis).

## Ejemplo práctico

Para enumerar subdominios de un dominio de ejemplo y guardar el resultado en un fichero:

```bash
anubis -t example.com -o subdominios.txt
```

La opción `-t` indica el objetivo y `-o` el fichero de salida. Revisa la lista: algunos subdominios serán de
terceros o estarán caducados, y un resultado no confirma que el subdominio responda.

## Requisitos y limitaciones

- Python 3.10 o superior y pip.
- Nmap es opcional, pero se necesita para los escaneos de puertos y algunas comprobaciones de certificados.
- Las fuentes de terceros tienen sus propios límites de uso, y algunas requieren claves de API.
- El proyecto se describe como beta: puede cambiar o fallar sin aviso.
- Enumerar subdominios de un dominio ajeno sin autorización no es legítimo.

## Errores frecuentes

- **Faltan dependencias al instalar en Linux.** Instala las dependencias del sistema que indica la documentación.
- **Muy pocos resultados.** Algunas fuentes no devuelven datos para dominios pequeños o sin certificados públicos.
- **Un subdominio aparece pero no responde.** Es habitual. Compruébalo con una consulta DNS antes de concluir nada.

## Alternativas

Subfinder es una alternativa de código abierto para enumerar subdominios con fuentes pasivas. Sirve para
comparar resultados entre dos herramientas.
