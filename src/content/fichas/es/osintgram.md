---
titulo: "Osintgram"
descripcion: "Panel local que reúne datos públicos de una cuenta de Instagram: seguidores, hashtags, lugares y horarios. Úsalo para revisar tu propio perfil."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Osintgram es una herramienta de código abierto (licencia GPL-3.0) que recoge la información pública de una cuenta de
Instagram y la ordena en un panel. Desde la versión 2.0 se maneja desde una web que se ejecuta en tu propio equipo,
en la dirección `127.0.0.1`. Tiene 29 consultas agrupadas en perfil, red, contenido y contactos.

En una investigación legítima sirve para ver qué dice un perfil público de sí mismo: la biografía y sus enlaces,
las ubicaciones de las publicaciones, las horas en que publica o las cuentas con las que interactúa. Su uso más útil
es el defensivo: revisar tu propia cuenta para ver cuánto se puede deducir de ella desde fuera.

El riesgo está en los datos que devuelve. Muchas consultas son de otras personas: seguidores, personas etiquetadas o
correos y teléfonos públicos de contactos. Esa información sirve también para perfilar a alguien, así que la
herramienta pide usar cuentas propias de prueba y tratar los resultados con la normativa de protección de datos.

## Instalación

Necesitas Python 3.10 o superior. Desde la carpeta del proyecto, instala las dependencias y arranca la web:

```bash
pip install -r requirements.txt
uvicorn src.web.app:app --host 127.0.0.1 --port 8000 --reload
```

Después abre `http://127.0.0.1:8000`. El proyecto también ofrece `make run` y, con Docker, `docker compose up --build`.

Hace falta un origen de datos. Puedes pegar una clave de HikerAPI en el panel inicial (es un servicio de pago) o usar
una cuenta propia de Instagram con instagrapi, que es gratuito pero puede acabar bloqueado. Las claves y credenciales
se guardan en `config/credentials.ini`, que está excluido del control de versiones: no lo subas nunca.

## Ejemplo práctico

Caso: quieres saber qué ve un desconocido cuando mira tu perfil. Usa una cuenta propia o una cuenta de prueba que
hayas creado para esto. En el ejemplo, el perfil consultado es `osintbook_demo`, un nombre ficticio.

1. Arranca el servidor y abre la dirección `http://127.0.0.1:8000`.
2. Pega tu clave de HikerAPI, o elige el origen instagrapi con tu cuenta de prueba.
3. En el modo base, marca las consultas del grupo **Perfil** (biografía, enlaces, contadores) y ejecútalas para `osintbook_demo`.
4. Revisa el resultado. Si la biografía muestra un correo o un teléfono públicos, valora quitarlos.
5. Antes de lanzar consultas de **Contactos** o **Red**, mira el coste estimado que muestra el panel: cada consulta cuesta.

No hay salida de ejemplo: el ejemplo describe los pasos, porque no se ha consultado Instagram con una clave ni con una cuenta.

## Requisitos y limitaciones

- Solo ve cuentas públicas. Los perfiles privados no se pueden consultar.
- Con HikerAPI cada consulta tiene un coste. El panel lo calcula antes de ejecutar.
- Con instagrapi usas una cuenta real de Instagram, que puede restringirse. El propio README recomienda no usar tu cuenta principal.
- La web no tiene autenticación. Está pensada para tu equipo: no la publiques en una red.
- El modo IA es opcional. Necesita Ollama y un modelo de unos 4,7 GB (`llama3.1:8b`).

## Errores frecuentes

- **Faltan módulos al arrancar**: instala las dependencias dentro de un entorno virtual con `pip install -r requirements.txt`.
- **La página no carga en el puerto 8000**: otro programa lo está usando. Cambia el valor de `--port` en el comando.
- **La clave de HikerAPI no se acepta**: el panel la comprueba antes de guardarla. Revisa que sea la clave de tu cuenta.
- **No aparece ningún dato**: el perfil es privado o no existe. No hay forma de ver un perfil privado con esta herramienta.

## Alternativas

Para una vista rápida de cómo se ve un perfil público, sin instalar nada, un visor web como Inflact Instagram Viewer
cubre una parte del trabajo. Osintgram tiene sentido cuando quieres análisis de red y de contenido en un solo panel
y estás dispuesto a configurar un origen de datos. Si lo que buscas es comprobar en qué otras webs aparece un mismo
nombre de usuario, mira Sherlock o Maigret.
