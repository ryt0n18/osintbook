---
titulo: "Criminal IP"
descripcion: "Buscador de activos en internet: IP, dominios y certificados, con sus servicios expuestos y su valoración de riesgo. Requiere cuenta."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Criminal IP es un buscador de activos en internet. Indexa direcciones IP, dominios y certificados, y para cada uno
muestra los puertos abiertos, los servicios que responden, la ubicación, el proveedor de red y algunas valoraciones
de riesgo basadas en su propia inteligencia de amenazas.

Su uso defensivo más claro es revisar lo que tu organización expone: que tus IP y dominios no tengan servicios que no
deberían estar a la vista, o que un certificado o una IP no aparezcan asociados a algo malicioso. Se parece a Shodan,
con más énfasis en la valoración de riesgo.

Es un servicio con cuenta: hay un plan gratuito con un número reducido de créditos y planes de pago para más consultas.

## Instalación

No hay nada que instalar. Crea una cuenta en la web oficial (es un paso que debes dar tú) y entra en el buscador.
Para uso automático, la API se gestiona desde la cuenta con su clave. Los vídeos oficiales están en el centro de
conocimiento de la web.

## Ejemplo práctico

Caso: quieres revisar los servicios visibles de una IP de tu organización. Usamos `192.0.2.10`, una dirección de
documentación reservada (RFC 5737), así que el resultado es ilustrativo.

1. Entra con tu cuenta y escribe `192.0.2.10` en la barra de búsqueda.
2. Revisa el resumen: país, proveedor de red y puertos abiertos.
3. Mira el apartado de riesgo y de servicios. Un puerto de administración abierto a internet (por ejemplo, un
   acceso remoto) es el primer punto que querrías cerrar.
4. Repite la búsqueda con el dominio de la web que publica esa IP y compara los resultados.

El buscador exige cuenta y limita las consultas del plan gratuito, así que aquí no se muestra una salida; estos son
los pasos.

## Requisitos y limitaciones

- Necesitas cuenta. El plan gratuito tiene créditos limitados, así que conviene preparar las consultas.
- Los datos reflejan lo que su rastreo ha visto en un momento dado. Un servicio que acaba de cerrarse puede seguir
  apareciendo.
- Las valoraciones de riesgo son orientativas: un resultado marcado no prueba un ataque, y uno limpio no garantiza
  que todo esté bien.
- Solo debes consultar activos de los que tienes permiso para revisar, por ejemplo los tuyos.

## Errores frecuentes

- **La búsqueda dice que no hay créditos** → has agotado los del plan gratuito. Espera al reinicio o revisa el plan.
- **Un resultado muestra un servicio que ya no existe** → los datos pueden ir por detrás. Confirma con una comprobación
  directa en tu servidor.
- **No aparece nada para un dominio nuevo** → el rastreo aún no lo ha indexado. Prueba con la IP de su web.

## Alternativas

Shodan es el buscador de referencia para exposición de servicios y es la alternativa más conocida. Netlas hace algo
parecido con su propio índice. SpiderFoot sirve para automatizar la recogida de datos sobre un dominio desde muchas
fuentes a la vez.
