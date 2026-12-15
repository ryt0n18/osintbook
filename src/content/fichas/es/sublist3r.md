---
titulo: "Sublist3r"
descripcion: "Busca subdominios de un dominio consultando buscadores y fuentes públicas, con fuerza bruta opcional. Herramienta de línea de comandos en Python."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Sublist3r es una herramienta de línea de comandos, escrita en Python, que busca los **subdominios** de un dominio. Un subdominio es la parte que va delante del dominio principal: `dev.example.com` es un subdominio de `example.com`. Muchos de ellos, como los de pruebas o de intranet, no aparecen en la portada de una organización, así que listarlos ayuda a ver qué tiene publicado.

Según su documentación, consulta buscadores (Google, Yahoo, Bing, Baidu, Ask) y servicios públicos como Netcraft, VirusTotal, ThreatCrowd, DNSdumpster y los registros de certificados SSL. También puede añadir una búsqueda por fuerza bruta con una lista de nombres habituales.

En una investigación sirve para hacer un primer mapa de subdominios de una organización, o para revisar tu propio dominio y ver qué has dejado expuesto sin querer. Por defecto solo pregunta a esas fuentes. La fuerza bruta sí envía consultas DNS directas al dominio, y la opción de puertos (`-p`) contacta con los servidores encontrados.

## Instalación

Necesitas Python 3 y `pip`. Descarga el repositorio oficial e instala sus dependencias (`requests` y `dnspython`):

```bash
git clone https://github.com/aboul3la/Sublist3r.git
cd Sublist3r
pip install -r requirements.txt
```

El README muestra `sudo pip install`. Con un entorno virtual (`python3 -m venv`) no hace falta `sudo`. Al ejecutarla con Python 3 verás avisos `SyntaxWarning` sobre el código; no impiden que funcione. Para ver todas las opciones, usa `python sublist3r.py -h`.

## Ejemplo práctico

Queremos los subdominios de `example.com`, un dominio reservado para ejemplos. Usamos solo la fuente de certificados SSL, quitamos los colores y guardamos el resultado en un archivo:

```bash
python sublist3r.py -n -d example.com -e ssl -o ejemplo-subdominios.txt
```

- `-d` indica el dominio a enumerar.
- `-e ssl` limita la búsqueda a los registros de certificados. Sin `-e`, consulta todas las fuentes, y tarda más.
- `-n` desactiva los colores, útil para guardar la salida.
- `-o` escribe la lista en un archivo, un subdominio por línea.

Las fuentes públicas que consulta la herramienta no siempre responden, así que aquí no se muestra una salida; estos son los pasos. Cuando tengas la lista, quita los repetidos con `sort -u ejemplo-subdominios.txt`. Si quieres saber qué puertos responden en esos nombres, añade `-p 80,443`, pero ten en cuenta que esa opción sí contacta con los servidores.

## Requisitos y limitaciones

- Python 3 y `pip`. Las dependencias son `requests` y `dnspython`, que vienen en `requirements.txt`.
- Depende de servicios de terceros. Si un buscador bloquea las consultas o cambia su web, esa fuente deja de devolver resultados.
- Su último cambio en el repositorio es de agosto de 2024. El código puede no seguir el ritmo de las fuentes que consulta.
- Solo encuentra nombres que aparecen públicamente en algún sitio. No da una lista completa del dominio, y puede incluir subdominios ya desaparecidos.
- La fuerza bruta (`-b`) hace muchas consultas y tarda. Úsala solo en dominios que administres o en los que tengas permiso.

## Errores frecuentes

- **`ModuleNotFoundError: No module named 'requests'`** → las dependencias no están instaladas en el Python que usas. Activa tu entorno virtual y ejecuta `pip install -r requirements.txt` dentro de la carpeta del proyecto.
- **No aparece ningún resultado** → las fuentes públicas se caen a menudo. Prueba con otras fuentes en `-e` o repite la consulta más tarde.
- **Muchos avisos `SyntaxWarning` al arrancar** → vienen del código con versiones nuevas de Python. No son un error.
- **Tarda muchísimo** → suele ser la fuerza bruta (`-b`) o una fuente lenta. Quita `-b` y limita las fuentes con `-e`.

## Alternativas

Para listar subdominios a partir de certificados, crt.sh consulta directamente los registros de Certificate Transparency y es más estable. Si prefieres una búsqueda en la web, DNSdumpster ofrece una consulta parecida. SpiderFoot combina muchas fuentes en un solo análisis. Sublist3r es sencilla si ya trabajas en la terminal, pero si necesitas resultados constantes, elige una fuente con mantenimiento activo.
