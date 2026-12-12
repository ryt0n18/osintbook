---
titulo: "VirusTotal"
descripcion: "Pasa un archivo, enlace, dominio o IP por decenas de antivirus y servicios de reputación a la vez. Gratis en la web, sin instalar nada."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

VirusTotal es un servicio web que analiza **archivos, enlaces, dominios e IP** con decenas de antivirus y servicios
de reputación a la vez, y te enseña qué opina cada uno. Pertenece a Google.

En una investigación sirve para:

- Comprobar si un archivo o un enlace sospechoso (por ejemplo, de un correo de phishing) ya está marcado como
  malicioso.
- Buscar un archivo por su **hash** (una huella única calculada a partir de su contenido) sin subirlo.
- Ver las **relaciones** de un indicador: qué dominios contacta un archivo, qué IP ha tenido un dominio, qué
  archivos se han descargado desde una URL.
- Leer los comentarios y votos de la comunidad sobre un indicador.

Además de la web, tiene una API (una interfaz para programas) y una herramienta oficial de terminal, `vt`, de
código abierto.

## Instalación

No hace falta instalar nada ni crear cuenta para consultar: entra en [virustotal.com](https://www.virustotal.com)
y elige archivo, URL o búsqueda.

La cuenta gratuita te da una **clave de API** para automatizar consultas. Con ella puedes usar la herramienta de
terminal `vt`: hay ejecutables para Linux, macOS y Windows en la página de versiones del repositorio, y paquetes
para Homebrew y winget que mantienen otras personas (los comandos aparecen en esta ficha). Después, guarda tu clave
con:

```bash
vt init
```

## Ejemplo práctico

Antes de subir nada, busca por hash. Así no compartes el archivo y a menudo ya hay un informe. Lo probamos con el
**archivo de prueba EICAR**, una cadena de texto inofensiva que todos los antivirus detectan a propósito para
comprobar que funcionan.

```bash
sha256sum eicar.com
```

```text
275a021bbfb6489e54d471899f7db9d1663fc695ec2fe2a2c4538aabf651fd0f  eicar.com
```

Pega ese hash en la caja de búsqueda de la web. Lo que vimos en la prueba:

```text
64 / 66   motores lo marcan como malicioso
Tamaño    68 B
Nombre    EICAR_Test.txt
Origen    distribuido por OffSec Services Limited (Kali Linux), según datos de la NSRL
```

- La cifra `64 / 66` es cuántos motores lo detectan del total que lo analizaron.
- Las pestañas **Details**, **Relations**, **Behavior** y **Community** dan los metadatos, las relaciones con
  dominios e IP, el comportamiento en entornos de prueba y los comentarios.
- Con la clave de API, lo mismo desde la terminal sería `vt file 275a021b…`.

## Requisitos y limitaciones

- **Lo que subes deja de ser privado.** VirusTotal comparte las muestras con la comunidad de seguridad y sus
  clientes de pago pueden descargarlas. No subas documentos con datos personales o confidenciales: busca su hash.
- La API gratuita está limitada a **4 consultas por minuto y 500 al día**, y no se puede usar en productos ni en
  flujos comerciales.
- Las búsquedas avanzadas y la descarga de muestras son de pago.
- Un resultado limpio no prueba que algo sea inofensivo: puede ser una amenaza nueva que nadie detecta aún.
- Unas pocas detecciones de motores poco conocidos suelen ser falsos positivos. Mira quién lo detecta, no solo
  cuántos.

## Errores frecuentes

- **La búsqueda de un hash no devuelve ningún informe** (en la API, `NotFoundError`) → nadie ha subido ese archivo. No significa que sea seguro; si no es
  confidencial, puedes subirlo para que lo analicen.
- **La API responde `429 QuotaExceededError`** → has pasado el límite por minuto, día o mes. El diario se reinicia a
  las 00:00 UTC. Espera o reparte las consultas.
- **macOS no deja abrir `vt`** → el sistema pone el ejecutable en cuarentena. Quítala con
  `xattr -d com.apple.quarantine` seguido de la ruta del programa, como indica el repositorio oficial.
- **Un enlace sale limpio pero sigue pareciendo phishing** → los análisis de URL se guardan; pulsa **Reanalyze**
  para pedir uno nuevo.

## Alternativas

VirusTotal es la primera parada para comprobar un indicador suelto: es rápido, gratis y reúne muchas opiniones.
Si necesitas analizar muchos indicadores en tu propio servidor y sin compartirlos, mira plataformas como IntelOwl o
Cortex, que consultan varios servicios desde un mismo sitio. Para ver cómo se comporta una web concreta, un
escáner de URL que guarde capturas y peticiones complementa bien a VirusTotal.
