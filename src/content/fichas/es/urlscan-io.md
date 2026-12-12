---
titulo: "urlscan.io"
descripcion: "Visita una web por ti y guarda lo que hace: captura, peticiones, dominios e IP que contacta. Ideal para revisar enlaces sospechosos sin abrirlos."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

urlscan.io es un **«entorno de pruebas» para webs**: le das una dirección, un navegador suyo la visita como lo haría
una persona y guarda todo lo que pasa. El informe incluye una **captura de pantalla**, todas las **peticiones** que
hizo la página, los dominios y las IP que contactó, los certificados, las cookies y los enlaces.

En una investigación sirve para:

- Ver qué hay detrás de un **enlace sospechoso** (un phishing, por ejemplo) sin abrirlo en tu equipo.
- Saber **dónde está alojada** una web y con qué otros servicios habla.
- Buscar en millones de análisis anteriores: quién más ha escaneado un dominio, qué otras webs usan el mismo archivo
  o la misma IP.
- Guardar el **estado de una web en un momento concreto**, como prueba.

Es un servicio de una empresa alemana. Tiene web, API (la interfaz para programas) y una herramienta oficial de
terminal.

## Instalación

No hay que instalar nada: entra en [urlscan.io](https://urlscan.io), pega la dirección y elige la **visibilidad** del
análisis antes de lanzarlo. Para usar la API con más margen, crea una cuenta gratuita y genera una clave.

La herramienta de terminal `urlscan` tiene ejecutables para Linux, macOS y Windows en su página de versiones, y en
macOS y Linux se instala también con Homebrew (el comando aparece en esta ficha). Luego guarda tu clave con
`urlscan key set`.

## Ejemplo práctico

Antes de escanear algo, busca si ya lo ha hecho otra persona. La búsqueda funciona incluso sin clave. Buscamos los
análisis públicos de `example.com`:

```bash
curl -s "https://urlscan.io/api/v1/search/?q=page.domain:example.com&size=3" \
  | jq '.total, .search_date_limit_days, (.results[] | {time: .task.time, visibility: .task.visibility, url: .page.url, ip: .page.ip, asn: .page.asnname})'
```

Salida resumida de la prueba (un resultado):

```text
2734
30
{
  "time": "2026-12-12T08:43:13.198Z",
  "visibility": "public",
  "url": "https://example.com/",
  "ip": "172.66.147.243",
  "asn": "CLOUDFLARENET - Cloudflare, Inc., US"
}
```

- `total` es cuántos análisis coinciden; `search_date_limit_days: 30` indica que, sin cuenta, la búsqueda solo llegó a
  los últimos 30 días.
- `ip` y `asn` dicen dónde se sirvió la página: aquí, en la red de Cloudflare.
- Cada resultado trae un identificador. Su informe completo está en `https://urlscan.io/result/<id>/`, con la captura
  y la lista de peticiones.
- La búsqueda usa campos del tipo `campo:valor`, como `page.domain:`, `page.ip:` o `hash:` (para un archivo concreto).

## Requisitos y limitaciones

- **Ojo con la visibilidad.** Un análisis **público** lo puede ver cualquiera; uno **no listado** solo tú y los
  clientes de pago; uno **privado**, solo tú. Si la URL lleva datos personales (un enlace de restablecer contraseña,
  un token), no la escanees en público.
- Las acciones tienen cuotas por minuto, hora y día; sin cuenta son más bajas (en la prueba, 30 búsquedas por
  minuto).
- Algunas búsquedas avanzadas (comodines, expresiones regulares, filtrar por veredicto) son de pago.
- urlscan.io ve la web desde **sus** servidores: una página que cambia según el país o el dispositivo puede
  mostrarte algo distinto.

## Errores frecuentes

- **La API responde `429`** → has agotado la cuota de esa acción. Espera al siguiente minuto, hora o día (se reinicia
  a medianoche UTC) o usa tu clave.
- **La captura sale en blanco o con un aviso de «acceso denegado»** → la web bloquea a los robots o al país desde el
  que escanea urlscan.io. Elegir otro país de escaneo es una función de pago; si no, compara con la Wayback
  Machine.
- **macOS no deja abrir `urlscan`** → Gatekeeper bloquea el ejecutable. Usa `xattr -c urlscan` o instálalo con
  Homebrew, como indica el repositorio oficial.
- **La búsqueda no encuentra un análisis antiguo** → sin cuenta solo se buscan los últimos 30 días.

## Alternativas

urlscan.io destaca cuando necesitas ver **cómo se comporta** una web: qué carga, adónde se conecta y qué aspecto tiene.
Para una opinión rápida de muchos antivirus sobre una URL o un archivo, VirusTotal lo complementa bien. Si lo que
quieres es ver cómo era una web hace meses o años, la Wayback Machine guarda copias históricas.
