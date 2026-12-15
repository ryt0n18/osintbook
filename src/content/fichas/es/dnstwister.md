---
titulo: "dnstwister"
descripcion: "Genera variantes de tu dominio (letras cambiadas, guiones, otros dominios) y comprueba cuáles están registradas, para detectar suplantaciones de tu marca."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

dnstwister toma un dominio y genera sus variantes: cambios de una letra, letras omitidas o repetidas, guiones, otros
dominios de primer nivel y combinaciones que se parecen a simple vista. Después indica cuáles de esas variantes están
registradas, porque una variante registrada puede servir para suplantar a tu marca.

Es un caso de uso defensivo claro: vigilar si alguien ha registrado un dominio que imita al tuyo para engañar a tus
clientes o para aprovechar erratas al escribir. Lo que miras es si una variante apunta a un sitio que se parece al
tuyo o si tiene servidores de correo configurados.

El sitio dnstwister.report ofrece una comprobación gratuita y planes de pago para vigilar los dominios de forma
continua. Su código original es un proyecto abierto, pero la web actual es un servicio aparte que se construyó sobre una
bifurcación de ese código en 2019.

## Instalación

No hay nada que instalar para usar el servicio: abre [dnstwister.report](https://dnstwister.report/), escribe tu dominio
en el formulario y lanza la comprobación. El código original está en el repositorio del proyecto, que admite ejecución
local con Python, pero el repositorio no se ha probado en esta ficha.

## Ejemplo práctico

Caso: quieres comprobar si hay variantes de tu organización registradas. Usamos `example.com`, dominio reservado para
ejemplos.

1. Abre la página principal de dnstwister.report.
2. Escribe `example.com` en el formulario de comprobación y envíalo.
3. Revisa la lista de variantes registradas. Para cada una, mira a qué IP apunta y si su web imita a la tuya.
4. Si una variante tiene servidor de correo y no la gestionas tú, guárdala y considera un aviso de suplantación al
   registrador o una denuncia en tu país.

El formulario no admite consultas automáticas, así que aquí no se muestra una salida; estos son los pasos.

## Requisitos y limitaciones

- Solo necesitas un navegador. La comprobación gratuita puede limitar el número de variantes que revisa.
- La vigilancia continua, las alertas y el resto de funciones requieren un plan de pago.
- Una variante registrada no prueba nada por sí sola: muchas pertenecen a terceros sin relación contigo.
- El repositorio original figura como sin mantener: su último cambio es de marzo de 2025.

## Errores frecuentes

- **La comprobación no muestra resultados** → revisa que escribiste solo el dominio, sin `https://` ni barras, y que está
  bien escrito.
- **Aparecen muchas variantes sin interés** → el servicio cubre todas las combinaciones posibles. Céntrate en las que
  tienen servidor de correo o una web activa.
- **Una variante aparece como registrada y luego deja de estarlo** → los registros cambian. Repite la comprobación
  cada cierto tiempo si vigilas tu marca.

## Alternativas

dnstwist es la herramienta de código abierto que hace el mismo trabajo desde la terminal y te deja ver qué algoritmo
generó cada variante. Para comprobar si hay certificados emitidos a nombres parecidos, crt.sh es el complemento natural.
urlscan.io analiza la web de una variante sin que la visites tú.
