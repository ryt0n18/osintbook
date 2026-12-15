---
titulo: "GreyNoise"
descripcion: "Indica si una IP escanea internet de forma masiva o es un servicio legítimo: sirve para separar el ruido de fondo de los ataques reales."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

GreyNoise observa el tráfico que recorre internet y clasifica las direcciones IP que **escanean de forma masiva**.
Buena parte de los accesos que aparecen en un registro de servidor no son ataques dirigidos: son robots que recorren
todas las direcciones buscando servicios abiertos. A eso lo llama **ruido** (noise).

Para cada IP, la API indica tres cosas: si ha sido vista escaneando internet en los últimos 90 días (`noise`), si
pertenece a un servicio legítimo conocido, como buscadores o servicios de terceros (`riot`), y una clasificación
(`classification`, con valores como `malicious` o `benign`).

En una investigación sirve para decidir si una IP que aparece en tus logs es un escáner genérico o merece más
atención. Tiene además un visualizador web y una biblioteca oficial para Python con línea de comandos.

## Instalación

La API se puede consultar sin instalar nada. Si quieres usar la biblioteca oficial o su comando, instálala con `pip`:

```bash
pip install greynoise
```

El comando `greynoise` queda disponible en la terminal. Para la consulta rápida, usa `greynoise quick` seguido de la IP.

## Ejemplo práctico

Un registro de tu servidor muestra accesos desde `192.0.2.1`. Esa dirección pertenece al rango reservado para
documentación, así que sirve como ejemplo del formato de respuesta. Consulta la API comunitaria sin clave:

```bash
curl -s https://api.greynoise.io/v3/community/192.0.2.1
```

Salida real de la prueba del 12/12/2026:

```json
{
    "ip": "192.0.2.1",
    "noise": false,
    "riot": false,
    "message": "IP not observed scanning the internet."
}
```

La respuesta llegó con código HTTP 404. Lo que importa aquí es el contenido: esa IP no tiene observaciones de escaneo.
Con una IP real que sí escanee, `noise` saldría como `true` y aparecería la clasificación.

Si quieres lo mismo desde la biblioteca, usa una IP pública (el comando rechaza las direcciones reservadas, como la del
ejemplo):

```bash
greynoise quick 203.0.113.0
```

## Requisitos y limitaciones

- La API comunitaria funciona sin clave, pero con un cupo bajo de consultas. La documentación habla de un número
  limitado de búsquedas al día o por semana, compartido con el visualizador en el caso de las cuentas gratuitas.
- Una IP con `noise: false` y `riot: false` no es una IP segura: solo significa que no hay observaciones de escaneo.
- La ventana de observación es de 90 días. Una IP que escaneó hace un año puede salir como no observada hoy.
- Las consultas de planes de pago, la API completa y los datos por lotes requieren cuenta y clave.

## Errores frecuentes

- **Respuesta HTTP 429 o mensaje de límite de consultas** → has agotado el cupo sin clave. Espera al siguiente periodo
  o regístrate para usar una clave.
- **`greynoise quick` responde «Non-Routable IP address»** → estás consultando una dirección reservada. Usa una IP pública.
- **Ves un 404 con «IP not observed scanning the internet»** → no es un fallo: es la respuesta normal para una IP sin
  escaneos registrados.

## Alternativas

**Shodan** busca lo que un equipo tiene abierto en internet, no si está escaneando a otros. Son complementarios: uno
dice qué expone una IP y el otro si esa IP anda sondeando a todo el mundo. **Censys** cubre también la infraestructura
expuesta.
