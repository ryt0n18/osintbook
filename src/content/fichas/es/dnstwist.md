---
titulo: "dnstwist"
descripcion: "Genera variantes de un dominio con erratas y letras parecidas y comprueba cuáles están registradas, para detectar suplantaciones de tu marca."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

dnstwist toma un nombre de dominio y fabrica sus **variantes**: letras cambiadas, omitidas o repetidas, guiones,
caracteres que se parecen a simple vista (un `1` por una `l`, una `rn` por una `m`), otros dominios de primer nivel
(`.com`, `.net`…) y más. Después consulta el DNS para ver cuáles están **registradas** y a qué IP apuntan.

Sirve para el uso defensivo clásico: descubrir dominios que imitan al tuyo o al de tu organización y que pueden
servir para *typosquatting* (aprovechar erratas al teclear) o para *phishing* (correos y webs que suplantan a una
marca). Con las opciones avanzadas también compara el aspecto de la web de cada variante con el original y avisa si
tiene servidores de correo configurados, algo que permitiría interceptar mensajes mal dirigidos.

Es una herramienta de terminal en Python, gratuita y de código abierto. Su autor mantiene además una versión web
en [dnstwist.it](https://dnstwist.it) para probarla sin instalar nada.

## Instalación

La forma más portable es `pip`, el instalador de Python. Usa la variante `[full]`: la básica funciona, pero sin las
piezas opcionales (consultas DNS completas, comparación de páginas, GeoIP). En macOS hay paquete de Homebrew y
también existe una imagen oficial de Docker. Los comandos exactos están en el apartado de instalación de esta ficha.

En Debian, Ubuntu, Kali y Fedora lo ofrecen los repositorios de la distribución; la versión puede ir por detrás de
la de `pip`.

## Ejemplo práctico

Caso: vigilas el dominio de tu organización (aquí, `example.com`, reservado para ejemplos). Salida real con la
versión 20250130 en Linux (Python 3.14). Para no tocar el DNS, empieza
pidiendo solo las variantes, sin consultas:

```bash
dnstwist --fuzzers hyphenation,omission --format list example.com
```

Salida (recortada a las primeras líneas; con estos dos algoritmos salieron 13 variantes en total):

```text
e-xample.com
ex-ample.com
exa-mple.com
exam-ple.com
examp-le.com
exampl-e.com
eample.com
examle.com
```

Sin `--fuzzers` se usan todos los algoritmos y para `example.com` salen casi dos mil variantes. Para ver cuáles
existen de verdad, quita `--format list` y añade `--registered`:

```bash
dnstwist --registered --format csv example.com
```

Cada fila trae el algoritmo que generó la variante (`hyphenation`, `omission`, `homoglyph`…), el dominio y sus
registros DNS. Que una variante aparezca registrada **no significa que sea maliciosa**: muchas son de terceros sin
relación. Lo que miras es si apunta a una IP con una web que imita a la tuya o si tiene servidor de correo.

Otras opciones útiles, según su documentación: `--dictionary` añade palabras típicas de phishing (`login`, `secure`),
`--tld` prueba otros dominios de primer nivel y `--format json` exporta los resultados.

## Requisitos y limitaciones

- Necesita Python 3 (o Docker). Con la instalación básica faltan funciones; usa `[full]`.
- Genera **miles** de consultas DNS. Un servidor DNS doméstico o de empresa puede quedarse corto: la documentación
  recomienda indicar otro con `--nameservers`.
- Solo ve lo que existe **en el momento de ejecutarlo**: para vigilar una marca hay que repetirlo cada cierto tiempo.
- Una variante registrada es un indicio, no una prueba. Hay que revisar a mano la web, el titular del dominio y
  la fecha de registro.
- El proyecto figura como «sin mantener»: la última versión es de enero de 2025 y el último cambio en el
  repositorio, de abril de 2025. Aun así sigue funcionando; no esperes novedades.

## Errores frecuentes

- **`WARNING: DNS features are limited due to lack of DNSPython library`** → has instalado la versión básica.
  Instala `pip install "dnstwist[full]"` y las consultas DNS completas funcionarán.
- **`error: externally-managed-environment` al usar `pip`** → las distribuciones Linux recientes no dejan instalar
  paquetes de Python en el sistema. Crea un entorno virtual (`python3 -m venv`) y ejecuta `pip` dentro.
- **Tarda mucho o salen muchos fallos de DNS** → son demasiadas consultas para tu servidor. Prueba `--nameservers`
  con un servidor público, o reduce el trabajo con `--fuzzers` o con `--registered`.
- **Demasiadas variantes y casi todas inútiles** → limita los algoritmos con `--fuzzers` (por ejemplo
  `homoglyph,hyphenation`) en vez de usarlos todos.

## Alternativas

Para vigilar tu dominio con calma, dnstwist es un buen punto de partida porque es transparente: ves qué variantes
genera y por qué. Si lo que buscas no son variantes sino certificados emitidos a nombres parecidos, mira crt.sh,
que registra los certificados TLS públicos. Para saber si una web concreta es sospechosa, urlscan.io y VirusTotal
la analizan sin que la visites tú. Los servicios comerciales de protección de marca cubren más y vigilan de forma
continua, a cambio de pago.
