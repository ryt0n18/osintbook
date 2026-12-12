---
titulo: "Masscan"
descripcion: "Escáner de puertos para rangos enormes de IP: averigua qué puertos responden en pocos minutos. Úsalo solo en redes tuyas o con permiso por escrito."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Masscan es un **escáner de puertos** pensado para recorrer rangos muy grandes de direcciones IP. Lanza paquetes TCP a
muchas máquinas a la vez y anota qué puertos contestan. No entra en los servicios ni analiza qué software hay
detrás: solo dice si un puerto responde o no.

Su uso se parece al de Nmap, el escáner más conocido. La diferencia es el enfoque: Nmap saca mucho detalle de
pocas máquinas; Masscan sirve para barridos amplios. En una investigación o en una auditoría propia sirve para:

- Comprobar qué puertos quedan abiertos en un rango **propio** (tu red, tus servidores, tu proveedor de hosting).
- Verificar que un cambio en el cortafuegos cerró lo que debía cerrar.
- Tener un inventario de la superficie que tu organización expone a internet.

Escanear redes que no son tuyas sin permiso puede tener consecuencias legales. Usa Masscan solo en sistemas
tuyos o con autorización por escrito.

## Instalación

No hay instalador: la documentación oficial indica compilarlo desde el código fuente. En Linux y macOS hacen falta
`make` y un compilador de C (gcc o clang). Los comandos son los del README del proyecto:

```bash
git clone https://github.com/robertdavidgraham/masscan
cd masscan
make
make install
```

Tras `make` se genera el binario en `bin/masscan`. `make install` lo copia al sistema; si falla por permisos,
hace falta ejecutarlo con privilegios de administrador. Para comprobar la instalación:

```bash
masscan --help
```

## Ejemplo práctico

Supongamos que quieres comprobar que el servidor de pruebas de `ejemplo.test` solo tiene abiertos los puertos 80 y
443. En la documentación, `192.0.2.0/24` es un rango reservado para ejemplos (RFC 5737), así que lo usamos como
ejemplo. Primero, la opción `--echo` muestra la configuración que usaría Masscan **sin enviar ningún paquete**:

```bash
masscan --echo -p80,443 192.0.2.0/24
```

Salida resumida de nuestra prueba (Masscan compilado en Ubuntu con gcc 15 y make):

```
rate = 100
ports = 80,443
range = 192.0.2.0/24
```

La línea `rate` es la velocidad de envío, en paquetes por segundo. Para un escaneo real de un rango propio,
empieza con una velocidad baja y ve subiéndola:

```bash
sudo masscan -p80,443 IP_O_RANGO_PROPIO --rate 100
```

Si quieres repetir la misma configuración, guárdala con `masscan --echo ... > mi-escaneo.conf` y ejecútala después
con `masscan -c mi-escaneo.conf`.

## Requisitos y limitaciones

- Necesita un compilador de C y `make` para instalarlo. Los ejemplos del README se ejecutan con privilegios de
  administrador.
- Está pensado para barridos amplios. Para analizar a fondo una sola máquina, usa Nmap.
- Tiene su **propia pila TCP/IP**, separada del sistema operativo. El README advierte de que cualquier cosa que no
  sea un simple escaneo de puertos puede chocar con el sistema. Para evitarlo, indica una IP de origen distinta
  (`--source-ip`) o un puerto de origen (`--source-port`) y bloquea ese puerto en el cortafuegos.
- Un escaneo rápido se nota en la red. Avisa al responsable antes de escanear un rango que no administras.

## Errores frecuentes

- **`make` falla con errores de compilación o no encuentra `gcc`** → instala `make` y un compilador de C
  (`gcc` o `clang`). El README lo indica como requisito.
- **Los banners (el software que se identifica tras conectar) no aparecen** → el sistema operativo corta la
  conexión antes que Masscan. Usa `--source-ip` o `--source-port` y bloquea ese puerto, como explica el README.
- **El escaneo va más lento o satura la red** → baja el valor de `--rate`.
- **`make install` falla** → es un problema de permisos: ejecútalo con privilegios de administrador.

## Alternativas

Nmap es la opción cuando quieres detalle de cada máquina, como la versión del software que responde. Masscan destaca
en rangos grandes. Si lo que te interesa es ver lo que otros ya han escaneado de una infraestructura, un buscador
como Shodan te da esa información sin que tú lances ningún escaneo.
