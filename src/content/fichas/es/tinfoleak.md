---
titulo: "Tinfoleak"
descripcion: "Analiza la actividad pública de una cuenta de Twitter/X: aplicaciones, dispositivos, lugares y hashtags. Hay web y programa de Python, sin mantenimiento."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Tinfoleak es un proyecto de código abierto (CC-BY-SA-4.0) de Vicente Aguilera Díaz para extraer y ordenar datos públicos
de Twitter/X. Tiene dos formas de uso que comparten la misma idea: el programa `tinfoleak.py`, que se ejecuta en tu equipo,
y la web tinfoleak.com, que genera un informe y lo envía por correo. Parten de un nombre de usuario, de unas coordenadas o de
una palabra clave, y buscan patrones: desde qué aplicaciones se publica, en qué lugares, con qué hashtags y menciones.

En una investigación legítima sirve para ver qué revela tu propia cuenta: qué dispositivos y aplicaciones aparecen,
si tus fotos llevan metadatos y si las ubicaciones de tus publicaciones dicen más de lo que quieres. La web se anuncia
como gratuita en su propia página; el programa es libre.

El riesgo es alto. El informe puede situar a una persona a partir de sus publicaciones y de sus fotos. Es de las herramientas
con más capacidad para perfilar a alguien, así que la ficha la plantea solo sobre tu propia cuenta.

## Instalación

El programa está escrito para Python 2.7. El README indica, para Debian o Ubuntu, estos comandos:

```bash
sudo apt install python-pip python-dev build-essential python2.7-dev python-pyexiv2 python-openssl
sudo pip install --upgrade pip
sudo pip install --upgrade virtualenv
sudo pip install --upgrade tweepy
sudo pip install --upgrade pillow
sudo pip install --upgrade exifread
sudo pip install --upgrade jinja2
sudo pip install --upgrade oauth2
```

Después edita `tinfoleak.conf` y rellena las cuatro claves OAuth (`CONSUMER_KEY`, `CONSUMER_SECRET`, `ACCESS_TOKEN` y
`ACCESS_TOKEN_SECRET`) de una aplicación de desarrollador de X, y ejecuta `tinfoleak.py`. Para la web no hay nada que instalar:
entra en tinfoleak.com.

## Ejemplo práctico

Caso: quieres revisar tu propia cuenta, para saber qué sale de ella cuando alguien la analiza.

1. Crea una aplicación de desarrollador en X y copia las cuatro claves en `tinfoleak.conf`. No las subas a ningún sitio.
2. Ejecuta `tinfoleak.py` e indica tu nombre de usuario.
3. Cuando termine el análisis, revisa las secciones de dispositivos y aplicaciones: te dicen desde qué programas publicas.
4. Mira el mapa de lugares. Si revela tu ciudad o tu rutina, borra las geoetiquetas de tus publicaciones.
5. Antes de subir fotos, elimina sus metadatos (ubicación y modelo de cámara).

No hay salida de ejemplo: el procedimiento describe los pasos y no se ha analizado ninguna cuenta.

## Requisitos y limitaciones

- Una cuenta de desarrollador de X para las claves OAuth. Las instrucciones del README enlazan a una documentación antigua de Twitter; hoy puede que las claves se obtengan de otra manera.
- Python 2.7, que ya no tiene soporte. Con Python 3 el archivo `tinfoleak.py` no se ejecuta: falla con un error de tabulaciones.
- El último cambio del repositorio es de febrero de 2019. Lo que dependa de la API de X puede no funcionar.
- La web no publica precios ni términos de uso detallados, y su página tiene una política de privacidad sin contenido visible.

## Errores frecuentes

- **`TabError` o `SyntaxError` al ejecutar**: estás usando Python 3. El proyecto necesita Python 2.7.
- **Error de autenticación**: revisa las cuatro claves en `tinfoleak.conf`, una por una, sin espacios sobrantes.
- **Pocos datos o ningún resultado**: la API de X ha cambiado desde que se escribió el proyecto. Sin una API vigente, el programa no obtiene la información.

## Alternativas

Para analizar una cuenta de X sin programar, la web es la opción más directa. Si lo que buscas es ver en qué otras
redes aparece un mismo nombre de usuario, Sherlock es más amplia. Para los metadatos de las fotos, ExifTool los lee
directamente, sin relacionarlos con ninguna cuenta.
