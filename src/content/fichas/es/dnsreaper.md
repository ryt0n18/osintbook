---
titulo: "dnsReaper"
descripcion: "Herramienta de código abierto que busca subdominios huérfanos que podrían ser tomados por un tercero. Úsala para revisar tus propios dominios."
actualizada: 2026-12-15
---

## Qué es y para qué sirve

dnsReaper es una herramienta de código abierto para detectar *subdomain takeover*: un subdominio cuyo registro
DNS apunta a un servicio que ya no existe, por ejemplo una web alojada en una plataforma que se dio de baja. Si
nadie vuelve a reclamar ese recurso, alguien podría registrarlo y servir contenido bajo el nombre de tu
dominio.

Su uso legítimo es revisar **los dominios de tu organización** antes de que alguien los aproveche. Escanea
rápidamente una lista de subdominios y compara lo que responde cada uno con firmas de servicios conocidos. En
una investigación, sirve para entender la infraestructura de una organización que tú mismo administras o que
te ha encargado auditar.

## Instalación

La forma más sencilla es con Docker, que no necesita instalar Python ni dependencias:

```bash
docker run punksecurity/dnsreaper --help
```

El repositorio oficial también permite ejecutarla directamente con Python, tras instalar sus dependencias:

```bash
pip install -r requirements.txt
python main.py --help
```

Ambas instrucciones salen del [README oficial](https://github.com/punk-security/dnsReaper#usage), donde están
todos los modos de uso.

## Ejemplo práctico

Un escaneo de un único dominio reservado, `example.com`, sirve para ver cómo funciona:

```bash
docker run -it --rm punksecurity/dnsreaper single --domain example.com
```

La herramienta consulta los registros DNS de cada subdominio y comprueba si alguno apunta a un servicio que
aparenta estar libre. El resultado indica el subdominio, el servicio al que apunta y si la firma coincide con
un posible takeover. Cualquier hallazgo se confirma a mano antes de actuar: un falso positivo es habitual.

## Requisitos y limitaciones

- Docker, o Python con las dependencias del repositorio.
- Solo escanea los subdominios que le das, o los que sacas de un fichero o de un proveedor DNS con tus
  credenciales. No descubre subdominios por sí misma.
- Las firmas se mantienen en el repositorio; un servicio nuevo sin firma no aparece como hallazgo.
- Escanear dominios que no son tuyos o de tu organización, sin permiso, no es legítimo. Mantén el alcance en
  lo que administras o en lo que tengas autorizado por escrito.

## Errores frecuentes

- **«permission denied» al usar Docker.** Tu usuario no tiene permiso sobre el demonio de Docker. Añádelo al
  grupo `docker` o ejecuta el comando con los permisos adecuados.
- **Muchos resultados sin riesgo real.** Revisa cada hallazgo: un registro puede apuntar a un servicio activo
  que simplemente responde distinto.
- **No encuentra un subdominio conocido.** Solo analiza los que le pasas. Añade ese subdominio a la lista de
  entrada.

## Alternativas

Para descubrir subdominios antes de revisarlos, herramientas de enumeración como subfinder son el paso previo
habitual. Para revisiones más amplias, muchos equipos de seguridad usan también plantillas de comprobación
dentro de escáneres generales.
