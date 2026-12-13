---
titulo: "Google Trends"
descripcion: "Muestra cómo cambia el interés de búsqueda de un tema en Google, por país y periodo. Valores relativos de 0 a 100, útiles para fechar campañas y bulos."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Google Trends es un servicio de Google que muestra cómo evoluciona el interés por una búsqueda a lo largo del tiempo,
por país, región o ciudad, y permite comparar varios términos. Según la propia ayuda de Google, trabaja con una muestra
anonimizada y agregada de búsquedas; no identifica a nadie.

En una investigación sirve para fechar: ver cuándo empezó a subir el interés por un tema, comparar una campaña con
su impacto o comprobar si un bulo se dispara de repente o lleva meses circulando. Combinado con Google News, te da
el contexto de qué se publicó en esas fechas.

## Instalación

No hay nada que instalar. Entra en trends.google.com, escribe un término y elige el país y el periodo. Los gráficos
pueden descargarse en CSV desde la propia web.

## Ejemplo práctico

Queremos saber si el interés por un término ficticio, «producto de ejemplo», se disparó en España el último mes:

1. Escribe el término en el buscador y elige **España** y **Últimos 30 días**.
2. Mira el gráfico: un pico brusco suele coincidir con un evento o con una campaña. Anota la fecha del pico.
3. Añade un segundo término para compararlos, o cambia el país para ver si el interés es local o general.
4. Busca en Google News esa fecha para ver qué se publicó.

Si quieres ver los temas del día sin entrar en la web, Google ofrece también un feed RSS de búsquedas del día, por
ejemplo `https://trends.google.com/trending/rss?geo=ES`. Devuelve un XML con cada tema y un campo de «tráfico aproximado».
No está documentado como API pública, así que puede cambiar sin aviso.

## Requisitos y limitaciones

- Los valores son **relativos**: 100 es el pico del periodo y país que elegiste, no un número de personas. Por eso
  dos países no se pueden comparar en volumen absoluto, como indica la FAQ de Google.
- Los términos con poco volumen pueden no tener datos suficientes.
- Solo recoge búsquedas hechas en Google. No mide redes sociales ni otros buscadores.
- Un pico no demuestra la causa. Hace falta contrastarlo con otras fuentes.

## Errores frecuentes

- **Aparece «datos insuficientes»** → el término tiene muy poco volumen en ese periodo o zona. Prueba con una variante más común.
- **Dos países no cuadran** → los datos se normalizan por zona y periodo, así que las escalas no son comparables en cifras absolutas.
- **El término no aparece como tema** → prueba a buscarlo también en español y en inglés, y en varias ortografías.

## Alternativas

Google News sirve para buscar las noticias de una fecha concreta. Google Alerts avisa cuando aparece un término nuevo
en la web. Ninguna de las dos mide el interés de búsqueda, así que se complementan con Trends.
