---
titulo: "DNSRecon"
descripcion: "Script en Python para enumerar registros DNS de un dominio: NS, MX, SOA, TXT, SRV, transferencias de zona y subdominios. Ideal para revisar tu propia zona."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

DNSRecon es una herramienta de línea de comandos que consulta el DNS de un dominio y te devuelve lo que tiene
publicado: servidores de nombres (NS), correo (MX), el registro SOA, textos (TXT, donde van las políticas SPF y DMARC),
registros de servicios (SRV) y las direcciones de cada nombre (A y AAAA). También puede probar si un servidor de
nombres permite una transferencia de zona completa, un fallo de configuración clásico, y buscar subdominios con una
lista de palabras.

Es útil para revisar tu propia zona DNS: confirmar que solo tienes publicados los nombres que quieres, que el correo
está protegido con SPF y DMARC y que los servidores de nombres no permiten transferencias. Su autor la mantiene desde
hace años y la versión actual es la 1.7.0.

Es software libre con licencia GPL-2.0.

## Instalación

DNSRecon necesita Python 3.14 o superior y el gestor `uv`, que se instala siguiendo su propia documentación. Con `uv`
instalado, clona el repositorio oficial y sincroniza sus dependencias:

```bash
git clone https://github.com/darkoperator/dnsrecon.git
cd dnsrecon
uv sync
uv run dnsrecon -d example.com -t std
```

El paquete publicado en PyPI con el mismo nombre es una versión anterior (0.10.1 en el momento de esta ficha), así que
la forma recomendada es la del repositorio. En Debian y Kali también hay paquete, pero puede ir por detrás.

## Ejemplo práctico

Caso: quieres ver qué publica el DNS de tu dominio. Usamos `example.com`, reservado para ejemplos. La prueba se hizo en
Linux, con DNSRecon 1.7.0 y Python 3.14.4, el 12 de diciembre de 2026. Las direcciones pueden cambiar con el tiempo.

```bash
uv run dnsrecon -d example.com -t std
```

Salida (recortada; se han quitado las marcas de hora y los registros de claves DNSSEC):

```text
Starting enumeration for domain: example.com
std: Performing General Enumeration against: example.com...
DNSSEC is configured for example.com
 SOA elliott.ns.cloudflare.com 172.64.35.228
 NS hera.ns.cloudflare.com 108.162.192.162
 A example.com 104.20.23.154
 TXT example.com v=spf1 -all
 TXT _dmarc.example.com v=DMARC1;p=reject;sp=reject;adkim=s;aspf=s
Enumerating SRV Records
No SRV Records Found for example.com
Completed enumeration for domain: example.com
```

Lo que miras: el SPF `v=spf1 -all` indica que nadie puede enviar correo en nombre del dominio; la política DMARC
`p=reject` dice que los correos que fallen la comprobación se rechazan. Si esos registros faltaran en tu dominio, lo
arreglarías ahí. Para exportar el resultado, añade `-j salida.json` o `-c salida.csv`.

## Requisitos y limitaciones

- Python 3.14 o superior, y `uv` para gestionar el entorno.
- Las transferencias de zona y la fuerza bruta solo deben hacerse contra dominios tuyos o con permiso por escrito. Una
  fuerza bruta genera muchas consultas y puede levantar alertas.
- Los resultados son lo que responde el DNS en ese momento; un registro oculto para el público no aparece.
- Las opciones de Shodan necesitan clave propia.

## Errores frecuentes

- **`uv: command not found`** → instala `uv` según su documentación y abre una terminal nueva.
- **`Python 3.14 or higher` no cumplido** → instala una versión compatible y vuelve a sincronizar con `uv sync`.
- **`No SRV Records Found`** → no es un error: tu dominio no publica registros SRV comunes. Indica solo que no se
  encontraron.
- **La enumeración tarda o da fallos de resolución** → el servidor DNS local puede limitar consultas. Prueba con otro
  servidor usando la opción `-n`.

## Alternativas

DNSdumpster ofrece algo parecido en la web, sin instalar nada: listas de subdominios y registros de un dominio. Para
buscar dominios que imitan al tuyo, dnstwist se centra en esa tarea. crt.sh permite encontrar subdominios a partir de
certificados públicos.
