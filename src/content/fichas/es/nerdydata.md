---
titulo: "NerdyData"
descripcion: "Buscador del código fuente de webs: lista los dominios que usan una tecnología, un script o un fragmento de código, con filtros por país y rango."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

NerdyData es un **buscador del código fuente de las webs**. Según su portada, rastrea más de 14 millones de dominios y tiene catalogadas más de 1.130 tecnologías. Su rastreador renderiza cada página, JavaScript incluido, de modo que ve también los scripts de terceros, las cookies y las cabeceras HTTP.

Se maneja con «informes»: escribes una tecnología o un fragmento de código, y devuelve la lista de dominios que lo usan. Puedes combinar condiciones con **Y / O / NO** y filtrar por país, rango de popularidad, número de empleados, gasto estimado en tecnología o sector.

Está pensado sobre todo para ventas y marketing, pero también sirve para:

- Ver qué sitios usan un **script o plugin concreto**, por ejemplo uno que acaba de publicar un fallo de seguridad.
- Comprobar quién ha **copiado un fragmento** del código de tu web.
- Conocer la **pila tecnológica** de un dominio.

## Instalación

No se instala: es una web (https://www.nerdydata.com/). Hay además una extensión de navegador y un complemento de Gmail, ambos gratuitos según su página de precios, y una API de pago por uso.

## Ejemplo práctico

Caso: tu empresa (`example.com`) usa un plugin de chat que acaba de anunciar una vulnerabilidad en una versión concreta, y quieres saber si algún sitio de tu grupo sigue con esa versión. Un script del plugin se carga desde `chat.ejemplo.test/widget-1.4.js`.

1. Entra en https://www.nerdydata.com/reports/new.
2. En el buscador escribe el fragmento: `chat.ejemplo.test/widget-1.4.js`.
3. Abre «Filters» y, en «Domains», añade los dominios de tu grupo para que solo salgan esos.
4. Lanza la búsqueda. La lista contendrá los dominios cuyo código carga ese archivo.
5. Para cada dominio de la lista, actualiza el plugin. Después repite la búsqueda para confirmar que ya no sale.
6. Para vigilarlo en el tiempo, repite la búsqueda cada cierto tiempo.

Aquí se describen los pasos sin una salida de ejemplo.

## Requisitos y limitaciones

- Con cuenta gratuita se desbloquean hasta 100 filas por informe, según su página de precios. Los planes de pago empiezan en 100 dólares al mes y suben las filas por descarga.
- La API es de pago por uso y no está incluida en las suscripciones.
- Los resultados incluyen datos de contacto de empresa; úsalos solo para el fin legítimo que declares.
- Es un índice: una página puede haber cambiado desde el último rastreo.
- Según su página de precios, los periodistas e investigadores que vayan a publicar un informe con sus datos pueden pedir acceso gratuito.

## Errores frecuentes

- **El informe sale con 0 resultados** → el fragmento no coincide letra por letra. Prueba con una parte más corta del archivo o del dominio.
- **Salen demasiados dominios** → añade filtros por país o rango, o combina con la condición NO.
- **Solo ves unas pocas filas** → la cuenta gratuita limita las filas; descargas completas requieren un plan.

## Alternativas

PublicWWW es la alternativa más directa: más sencilla de usar para búsquedas puntuales de código, sin tanto filtro de empresa. Para analizar una sola página con detalle, urlscan.io.
