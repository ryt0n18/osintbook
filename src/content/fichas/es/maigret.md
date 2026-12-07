---
titulo: "Maigret"
descripcion: "Busca un nombre de usuario en miles de webs y saca los datos públicos de cada perfil en un informe. Gratis, de código abierto y sin claves de API."
actualizada: 2026-12-05
---

## Qué es y para qué sirve

Maigret busca un **nombre de usuario** en miles de webs, igual que Sherlock, pero va un paso más allá: cuando
encuentra una cuenta, entra en el perfil y **extrae los datos públicos** que haya (nombre, foto, enlaces a
otras redes, identificadores). Con esos datos nuevos puede lanzar búsquedas en cadena.

Se usa para:

- Mapear en qué servicios aparece un alias y **juntar todo en un informe** (HTML, PDF, JSON, CSV o un grafo).
- Descubrir **otros alias** de la misma persona a partir de los enlaces de sus perfiles.
- Auditar tu propia huella digital: qué dicen de ti los perfiles que tienes abiertos.

Es software libre (licencia MIT), lo mantiene la comunidad del proyecto en GitHub y su base de datos tiene más
de 10.000 sitios. No necesita cuentas ni claves de API.

## Instalación

Necesitas **Python 3** y `pip`, el instalador de paquetes de Python. El mismo comando sirve en Linux, macOS y
Windows. Si prefieres no tocar tu Python, usa la imagen de **Docker**: el informe se guarda en la carpeta que
montes con `-v`.

En Windows hay otra opción sin Python: el ejecutable `maigret_standalone.exe` de la página de *releases* del
repositorio. Puedes abrirlo con doble clic (te pedirá el usuario) o desde la terminal.

La primera vez que lo ejecutas descarga la base de datos de sitios actualizada. Comprueba que funciona con
`maigret --version`. Esta ficha se probó con la versión 0.6.7 en Linux, instalada con `pip`.

## Ejemplo práctico

Buscamos el alias ficticio `osintbook_demo` solo en cuatro sitios, para ir rápido y ver cómo responde:

```bash
maigret osintbook_demo --site GitHub --site Reddit --site Wikipedia --site DockerHub --print-not-found
```

Salida resumida:

```text
[*] Checking username osintbook_demo on:
[-] GitHub: Illegal Username Format For This Site!
[-] GitHubGist [GitHub]: Not found!
[!] Too many errors of type "Access denied" (40.0%).
[!] Too many errors of type "Rate limited" (20.0%). Try `-n 10` to lower parallelism...
[*] Short text report:
Search by username osintbook_demo returned 0 accounts.
```

- `[+]` es una cuenta encontrada; `[-]`, no encontrada o formato no válido en ese sitio.
- Los avisos `Access denied` y `Rate limited` significan que algunos sitios **bloquearon la consulta**: no es lo
  mismo que «no existe». Con `--print-errors` ves cuáles.
- Sin `--site`, revisa los 500 sitios más visitados. Con `-a` revisa todos, y con `--tags` filtras por tipo o
  país (`--tags photo` o `--tags es`).
- Añade `--html` o `--pdf` para el informe, y `--web 5000` para abrir una interfaz en el navegador en
  `http://127.0.0.1:5000`.

## Requisitos y limitaciones

- Python 3 (o Docker) y conexión a internet. Los informes PDF necesitan un paquete extra: `pip install
  'maigret[pdf]'`.
- Muchas webs bloquean las consultas automáticas o limitan la velocidad. Habrá resultados que no puede
  comprobar.
- Igual que cualquier buscador de alias, da **falsos positivos**: confirma cada perfil a mano.
- Un alias no identifica a una persona: dos personas pueden usar el mismo nombre de usuario.
- El modo de análisis con IA (`--ai`) es opcional y necesita una clave de un servicio de IA compatible con OpenAI.

## Errores frecuentes

- **Muchos «Rate limited»** → baja el número de consultas a la vez con `-n 10` o repite la búsqueda más tarde.
- **Muchos «Access denied»** → son webs con protección anti-robots. Prueba la opción `--cloudflare-bypass` que
  describe la documentación, o acepta que esos sitios no se pueden comprobar.
- **Un resultado sospechoso** → busca en ese sitio un nombre que no puede existir
  (`maigret qzxvw93kfpl2 --site NombreDelSitio`). Si también sale como encontrado, es un falso positivo.
- **Falla al instalar `maigret[pdf]`** → en Linux y macOS necesita librerías gráficas del sistema. Sigue la guía
  de instalación de la documentación oficial o usa `--html` en su lugar.

## Alternativas

Elige Maigret si necesitas cubrir muchos sitios y sacar datos de los perfiles para seguir tirando del hilo.
Para una comprobación rápida y ligera de si un alias existe, Sherlock es más sencillo y da menos ruido. Si no
quieres instalar nada, los buscadores web de nombres de usuario hacen una comprobación básica desde el
navegador.
