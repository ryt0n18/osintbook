---
titulo: "google-play-scraper"
descripcion: "Biblioteca de Node.js que lee la información pública de las aplicaciones de Google Play: nombre, desarrollador, valoraciones y descargas."
actualizada: 2026-12-15
---

## Qué es y para qué sirve

google-play-scraper es una biblioteca de código abierto para Node.js que lee la información pública de las aplicaciones
de Google Play. Permite consultar una app por su identificador, buscar aplicaciones por término, listar las de una
categoría o ver las de un desarrollador.

En una investigación sirve para revisar una aplicación móvil: quién la publica, en qué países está disponible,
cómo se valora y desde cuándo. Son datos públicos de la tienda, pero no sustituyen a la verificación de la propia app.

## Instalación

La biblioteca se instala con npm, con Node.js instalado:

```bash
npm install google-play-scraper
```

El repositorio oficial, con la lista completa de funciones, está en
[github.com/facundoolano/google-play-scraper](https://github.com/facundoolano/google-play-scraper).

## Ejemplo práctico

Un script corto que consulta la ficha pública de una aplicación conocida por su identificador:

```javascript
const gplay = require('google-play-scraper');

gplay.app({ appId: 'com.google.android.apps.translate' })
  .then(app => console.log(app.title, app.developer, app.score));
```

El resultado es un objeto con los datos públicos de la ficha. Cambia el identificador por el de la app que quieras revisar.

## Requisitos y limitaciones

- Node.js instalado y npm.
- No es una API oficial de Google. Si Google Play cambia su página, la biblioteca puede dejar de funcionar hasta
  que se actualice.
- Hacer muchas consultas seguidas puede provocar bloqueos temporales. Espera entre peticiones.
- Solo lee lo que es público: no accede a datos de cuentas ni a compras.

## Errores frecuentes

- **`Cannot find module`.** La biblioteca no está instalada en la carpeta del proyecto. Ejecuta `npm install` allí.
- **La app no se encuentra.** Comprueba el identificador en la URL de la ficha de Google Play.
- **Datos vacíos o incompletos.** Puede deberse a un cambio en la tienda. Revisa las incidencias del repositorio.

## Alternativas

Para una revisión puntual, la propia ficha de la app en Google Play basta. La biblioteca es útil cuando necesitas
revisar muchas aplicaciones con un mismo script.
