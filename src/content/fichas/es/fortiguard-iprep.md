---
titulo: "FortiGuard Reputation Service"
descripcion: "Buscador de Fortinet que indica la categoría y la reputación de una IP, dominio o URL en sus bases de amenazas y filtrado web."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

FortiGuard Labs es el laboratorio de inteligencia de amenazas de Fortinet. Su buscador te permite consultar una IP, un dominio o una URL y ver en qué categoría la tiene catalogada y, con el filtro de reputación, si aparece relacionada con amenazas como botnets.

Es un buen primer vistazo a una dirección IP antes de investigarla en detalle, sobre todo cuando quieres saber si ya está clasificada como maliciosa.

## Instalación

No hay software ni cuenta para la consulta básica. Se usa en `https://www.fortiguard.com/search`. Para la reputación de IP, la búsqueda admite el parámetro `engine=7`, que filtra por «IP Reputation/Anti-Botnet» según comprobamos. La antigua dirección `https://www.fortiguard.com/iprep` redirige hoy a la búsqueda de filtrado web, así que conviene usar la URL con el parámetro.

## Ejemplo práctico

Consultamos la IP reservada `192.0.2.1` con el filtro de reputación:

```text
https://www.fortiguard.com/search?q=192.0.2.1&engine=7
```

Resultado de la prueba (12 de diciembre de 2026):

```text
Search Results | FortiGuard Labs
IP Reputation/Anti-Botnet
Total: 0 results ( 11ms )
No results
```

Para una IP real, el procedimiento es el mismo: cambia `192.0.2.1` por la dirección que estás investigando. Si aparece en los resultados, la página muestra la categoría o la entrada asociada. Si no aparece, la IP no está catalogada en esa base.

## Requisitos y limitaciones

- Gratuito. En la consulta que probamos no pedía cuenta ni resolvía un captcha.
- Un resultado vacío no significa que la IP sea limpia: solo que no está catalogada en esa base.
- La base de filtrado web está pensada sobre todo para empresas, centros educativos y hogares. Sus categorías no siempre encajan con una investigación.
- La web no detalla cuándo se actualiza cada entrada más allá de sus notas de versión.

## Errores frecuentes

- **Ves `/iprep` y la página no es la que esperabas** → la dirección redirige a la búsqueda de filtrado web. Usa la URL con `engine=7`.
- **Sin resultados para una IP que sabes maliciosa** → puede que no esté catalogada. Fortinet tiene un formulario para pedir la revisión de una URL o IP; úsalo solo con pruebas.
- **Confundes categoría y reputación** → la categoría describe el tipo de contenido o de servicio; la reputación refleja si hay señales de abuso. Mira las dos.

## Alternativas

VirusTotal agrega muchos motores y permite ver el historial de un dominio o de un fichero, así que es la opción más completa para una segunda opinión. Pulsedive puntúa indicadores con su propio modelo de riesgo y es útil para contrastar.
