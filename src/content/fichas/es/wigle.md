---
titulo: "WiGLE"
descripcion: "Base de datos colaborativa de redes Wi-Fi con su ubicación. Sirve para estudiar la cobertura de tu red, pero revela datos de hogares y lugares."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

WiGLE (Wireless Geographic Logging Engine) es una base de datos de redes inalámbricas. La forman observaciones que
envían usuarios con una aplicación o con un programa que registra la señal y su posición GPS. Para cada red guarda el
nombre (SSID), el identificador del equipo (BSSID), el tipo de cifrado y el lugar donde se vio, y lo muestra en un mapa.

En una investigación sirve para ver qué redes existían en una zona en una fecha, estudiar la cobertura de un sitio,
o revisar el cifrado que usan los puntos de acceso de un área pública. Se usa mucho en investigación de seguridad y
en el estudio de redes.

El riesgo es alto, y por eso la ficha lo trata con cuidado. Un SSID y su ubicación pueden revelar dónde vive una
persona o en qué oficina trabaja. Por eso, usa WiGLE para entender redes en lugares públicos o para comprobar tu propia
red. No busques nombres de redes ajenas para averiguar dónde están las personas.

## Instalación

No hay nada que instalar para consultar el mapa: entra en la web. Para buscar con más opciones y para subir datos
necesitas una cuenta gratuita. También existe una aplicación para Android que registra las redes que detecta con el
GPS del teléfono y las sube a la base de datos.

## Ejemplo práctico

Quieres comprobar qué redes Wi-Fi aparecen en una plaza pública de ejemplo, como la Puerta del Sol de Madrid:

1. Entra en el mapa de búsqueda básica y sitúa la vista en la plaza.
2. Usa los filtros del mapa (posibles redes libres o comerciales, y las descubiertas por ti o por otros).
3. Revisa las estadísticas de cifrado a lo largo del tiempo para ver cómo han cambiado las redes de la zona.
4. Anota la conclusión sin identificar ninguna red concreta.

Si quieres comprobar tu propia red, busca su nombre exacto. Si aparece, sabrás que cualquiera puede consultarla.
No mostramos salida, porque cualquier resultado real podría ser un hogar.

## Requisitos y limitaciones

- Para buscar y subir datos necesitas cuenta. La API tiene su propia documentación y sus límites de uso.
- Los datos dependen de lo que alguien registró, en el lugar y el momento en que lo hizo. Una red que ya no existe puede seguir apareciendo.
- Las posiciones son aproximadas y pueden no coincidir con el punto exacto del equipo.
- La base de datos recoge redes que pertenecen a personas. Trátala como datos personales cuando los trabajes.

## Errores frecuentes

- **No aparece tu red**: puede que nadie la haya registrado o que la ubicación sea imprecisa. No es señal de nada.
- **El mapa muestra redes que ya no existen**: los datos son históricos. Compara fechas antes de sacar conclusiones.
- **No puedes subir datos**: la subida requiere cuenta y la aplicación debe tener permiso de ubicación.

## Alternativas

Para mapear la cobertura de telefonía móvil en lugar de redes Wi-Fi, OpenCelliD es el recurso adecuado. Si lo que
buscas es información pública sobre un lugar, OpenStreetMap aporta el contexto del mapa sin datos de redes.
