---
titulo: "WhatsApp-OSINT"
descripcion: "Script de terminal que consulta datos públicos de un número en WhatsApp: foto, cuenta Business o privacidad. Requiere una clave de RapidAPI."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

WhatsApp-OSINT es un script de Python para la terminal que consulta una API de terceros, alojada en RapidAPI, para
obtener datos visibles de un número de WhatsApp. El menú tiene seis consultas: foto de perfil, estado del usuario,
verificación de cuenta Business, información de dispositivos vinculados, información completa y configuración de
privacidad. El script solo envía el número y muestra la respuesta; los datos los devuelve la API.

El uso que tiene sentido es el defensivo: comprobar qué ve un desconocido de **tu propio número**. Si la foto, el estado
o la privacidad que muestra no son los que tienes configurados, sabrás qué ajustar. Es, además, una manera de comprobar
qué información llega a quien tiene tu número guardado.

El riesgo está en el dato. Un número ajeno es un dato personal de otra persona, y la foto o el estado pueden revelar
mucho sobre ella. Consultar números de terceros sin un motivo legítimo es invadir su privacidad.

## Instalación

El README indica estos pasos (en Windows, cambia `cp` por `copy`):

```bash
git clone https://github.com/kinghacker0/whatsapp-osint
cd whatsapp-osint
pip3 install -r requirements.txt
cp .env.example .env
```

Después abre `.env` y sustituye el valor de ejemplo por tu clave:

```
RAPIDAPI_KEY=tu_clave_aqui
```

Para obtener la clave, el README pide elegir un plan en la página de la API en RapidAPI (menciona el plan Basic) y copiar
la API Key de tu cuenta. Por último, ejecuta el script con `python3 whatsapp-osint.py`. En Windows, la orden suele ser `python`.

## Ejemplo práctico

Caso: quieres revisar tu propio número. Usa siempre tu número; no se muestra salida de ejemplo porque no se ha
consultado la API con ningún número ni con ninguna clave.

1. Arranca el script y elige la opción **6** (Privacy Settings) para ver qué configuración de privacidad devuelve la API.
2. Elige la opción **1** (Profile Photo) y mira qué foto ve alguien que no te tiene guardado. Si es una foto que no
   quieres mostrar, cambia la visibilidad en los ajustes de privacidad de la app.
3. Usa la opción **2** (User Status) para ver qué estado aparece. Si el estado tiene datos personales, edítalo.
4. Repite la consulta solo cuando cambies un ajuste, para no gastar consultas de la clave.

## Requisitos y limitaciones

- Hace falta una clave de RapidAPI. No se han podido comprobar los precios ni si existe un plan gratuito; revisa la página de la API antes de empezar.
- Python 3.8 o superior, y las librerías `requests`, `python-dotenv` y `colorama`.
- El README declara licencia MIT, pero el repositorio no incluye el archivo LICENSE.
- El último cambio del repositorio es de octubre de 2025.
- La API devuelve datos que el README no documenta campo a campo: lo que recibes depende de la respuesta de RapidAPI.

## Errores frecuentes

- **La API rechaza la clave**: revisa que `.env` contiene `RAPIDAPI_KEY=` con la clave completa y que el plan elegido está activo.
- **`cp` no se reconoce en Windows**: usa `copy .env.example .env`.
- **La foto no aparece**: la herramienta indica cuándo la foto está oculta o no existe. No es un error del script, y tampoco prueba nada por sí sola.
- **Número rechazado por el formato**: escríbelo con código de país y sin espacios, como indica el propio menú del script.

## Alternativas

Para saber si un número está activo, en qué operadora está y si se ha portado, HLR Lookup da datos de la red, sin
nombre ni foto. Para identificar quién llama, Hiya muestra el nombre y el motivo que su base de datos asocia al número.
Ninguna de las dos cubre lo que hace esta herramienta: si necesitas la foto o la configuración de privacidad, esta es la que las consulta.
