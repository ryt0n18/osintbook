---
titulo: "theHarvester"
descripcion: "Reúne subdominios, correos, IP y URL de un dominio a partir de fuentes públicas: certificados, buscadores, DNS. Libre y de terminal."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

theHarvester es un programa de terminal que **recoge información pública sobre un dominio u organización**:
subdominios, direcciones de correo, IP, URL, sistemas autónomos (ASN) y más. No la saca del objetivo, sino de
decenas de **fuentes**: registros de certificados (crt.sh, Certspotter), buscadores, bases de datos de DNS,
repositorios de código o plataformas de inteligencia de amenazas.

Es una herramienta clásica de la fase de **reconocimiento**. Sirve para:

- Ver qué subdominios y correos de **tu organización** están a la vista de cualquiera.
- Preparar una auditoría de seguridad autorizada.
- Comparar ejecuciones en el tiempo y detectar subdominios nuevos.

Distingue tres tipos de actividad. **P0** solo consulta fuentes externas y no toca el objetivo. **P1** hace
consultas DNS sobre él y **P2** se conecta directamente. P1 y P2 solo se ejecutan si las pides; úsalas solo con
dominios que controles o tengas permiso para auditar.

Además de la terminal, trae **HarvestView**, una interfaz web local, y una API REST.

## Instalación

Necesita **Python 3.14** y [uv](https://docs.astral.sh/uv/), el gestor de proyectos de Python. No te preocupes por
la versión de Python: `uv` la descarga sola si no la tienes. Los pasos son:

1. Clonar el repositorio.
2. Ejecutar `uv sync` para instalar las dependencias.
3. Lanzar el programa con `uv run theHarvester`.

Los comandos exactos aparecen en esta ficha.

En Kali Linux viene empaquetado (`sudo apt install theharvester`), aunque el paquete puede ir por detrás del
repositorio. Con Docker se levanta HarvestView, no la terminal, y antes hay que crear una clave de acceso, como
indican los comandos.

Probado en Linux con Python 3.14.4 y la rama principal (el programa se presenta como 5.0.0; la última versión
publicada es la 4.11.1).

## Ejemplo práctico

Una búsqueda pasiva (P0) sobre `example.com` con dos fuentes que no piden clave:

```bash
uv run theHarvester -d example.com -b crtsh,certspotter
```

Salida resumida de la prueba:

```text
[*] Activity: P0 passive collection
[*] Target: example.com
[*] Searching Certspotter.
[*] Searching Crtsh.
[*] No IPs found.
[*] No emails found.
[*] Hosts found: 1
---------------------
emudhra-lab.example.com
```

- `-d` es el dominio y `-b` las fuentes, separadas por comas.
- En lugar de fuentes concretas puedes pedir **tipos de resultado**: `-b subdomains`, `-b emails`…
- `-f informe` guarda los resultados en JSONL, JSON y XML.
- Que una fuente devuelva cero resultados no significa que no haya nada: puede haber fallado o estar saturada.
  Lee siempre el estado de cada fuente.

## Requisitos y limitaciones

- Python 3.14 y `uv`. Muchas fuentes funcionan sin clave, pero otras (Shodan, Hunter, GitHub…) necesitan la tuya
  en `~/.theHarvester/api-keys.yaml`. El programa crea ese archivo, sin claves, la primera vez que lo ejecutas.
- Las fuentes gratuitas tienen límites y a veces fallan (crt.sh se satura a menudo).
- Algunas fuentes devuelven mucho ruido. Por ejemplo, Hackertarget nos dio cientos de IP sin relación con
  `example.com`: revisa los resultados antes de sacar conclusiones.
- Guarda un historial local de ejecuciones en `~/.local/share/theHarvester/`.

## Errores frecuentes

- **`uv: command not found`** → instala uv siguiendo su documentación oficial (o en un entorno virtual con
  `pip install uv`).
- **`python3 theHarvester.py` no existe** → los tutoriales antiguos usan ese archivo, que ya no está. El comando
  actual es `uv run theHarvester`.
- **Una fuente aparece como fallida o limitada** → espera y repite, o añade tu clave de API en `api-keys.yaml`.
- **El paquete de Kali no tiene una opción que sale en la documentación** → el paquete va por detrás. Instálalo
  desde el repositorio.

## Alternativas

theHarvester es ideal para una primera foto rápida y repetible desde la terminal. Si quieres un análisis más amplio,
con interfaz web y cientos de módulos encadenados, SpiderFoot hace un trabajo parecido (aunque ya no se mantiene).
Para mirar solo certificados, crt.sh basta. Si buscas un programa con gráficos de relaciones, prueba Maltego.
