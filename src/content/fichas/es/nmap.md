---
titulo: "Nmap"
descripcion: "Escáner de red de código abierto: descubre equipos activos y qué puertos y servicios responden en ellos. Para inventariar tu propia red."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Nmap (de *Network Mapper*) es un escáner de red. Pregunta a una dirección IP o a un rango de direcciones qué equipos están activos, qué **puertos** tienen abiertos (cada puerto es una puerta por la que un programa atiende conexiones) y, con la detección de versiones, qué programa y qué versión responde en cada una.

En una investigación sirve para comprobar **qué expone** un equipo o una red que te corresponde, por ejemplo para revisar tu propia infraestructura. Los datos que da son del momento del escaneo: a diferencia de Shodan, no consulta un índice de terceros, sino que pregunta tú mismo a los equipos.

Es de código abierto, con una licencia propia llamada NPSL (Nmap Public Source License).

## Instalación

Nmap se descarga desde la página oficial, con paquete para cada sistema:

- **Windows**: instalador `.exe` desde nmap.org/download.html.
- **macOS**: instalador `.dmg` desde la misma página.
- **Linux**: paquetes RPM para distribuciones basadas en Red Hat, y para el resto, el paquete de tu distribución o compilación desde el código fuente (instrucciones en el libro oficial de Nmap).

La versión oficial más reciente es la 7.993. En la prueba de esta ficha se usó la 7.98 que ya estaba instalada en el equipo:

```bash
nmap --version
```

## Ejemplo práctico

Queremos saber qué servicios responden en la propia máquina, sin tocar ninguna red ajena. Escaneamos `127.0.0.1` (el propio equipo) en tres puertos habituales: SSH (22), web (80) y web con cifrado (443).

```bash
nmap -sT -p 22,80,443 127.0.0.1
```

Resultado de la prueba (Nmap 7.98, Linux):

```
PORT    STATE  SERVICE
22/tcp  closed ssh
80/tcp  closed http
443/tcp closed https
```

`closed` significa que el equipo responde, pero no hay ningún programa escuchando en ese puerto. Si hubiera un servidor web, aparecería `open`. Para saber qué programa atiende un puerto abierto, añade `-sV`:

```bash
nmap -sV -p 22 127.0.0.1
```

La opción `-sT` hace un escaneo de conexión completa, que no necesita privilegios especiales. Los escaneos SYN (`-sS`), más discretos, requieren permisos de administrador.

## Requisitos y limitaciones

- Escanea solo redes y equipos que sean tuyos o para los que tengas permiso por escrito. Escanear sistemas ajenos puede ser delito en muchos países y suele generar alertas en el otro lado.
- Un escaneo rápido puede pasar por alto puertos. Con `-p-` se revisan los 65 535 puertos, pero tarda mucho más.
- Un firewall puede hacer que un puerto aparezca como `filtered`: no se sabe si está cerrado o si algo lo bloquea.
- Si el equipo no responde al descubrimiento inicial (ping), Nmap puede darlo por caído. La opción `-Pn` omite ese paso y trata todos los equipos como activos.

## Errores frecuentes

- **`Host seems down`** → el equipo no responde al descubrimiento. Prueba con `-Pn`, y comprueba que realmente está encendido y accesible.
- **Todos los puertos aparecen como `filtered`** → lo habitual es un cortafuegos entre tú y el equipo. No es un fallo de Nmap.
- **`You requested a scan type which requires root privileges`** → el escaneo SYN (`-sS`) necesita permisos de administrador. Con `-sT` no hace falta.

## Alternativas

Shodan y Censys ofrecen resultados de escaneos ya hechos por ellos sobre internet, sin que tengas que escanear tú; sirven para mirar equipos que no controlas, siempre dentro de lo que permiten sus condiciones de uso. Para una red propia, Nmap sigue siendo la opción directa.
