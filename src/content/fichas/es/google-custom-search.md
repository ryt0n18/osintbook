---
titulo: "Google Programmable Search Engine"
descripcion: "Crea tu propio buscador que consulta solo las webs que elijas, con el motor de Google. Útil para investigar fuentes concretas."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Programmable Search Engine (antes Custom Search Engine) te deja montar un buscador propio que usa Google pero solo
mira las webs que tú le indiques. Se gestiona en [programmablesearchengine.google.com](https://programmablesearchengine.google.com),
la dirección a la que redirige la antigua `cse.google.com`.

En OSINT se usa para crear un buscador por tema: por ejemplo, uno que solo consulte registros oficiales, medios
de un país o repositorios de documentos. Así buscas una vez en veinte webs a la vez.

## Instalación

No se instala. Necesitas una cuenta de Google. Entras en el panel, pulsas **Añadir**, escribes las webs que quieres
incluir y obtienes una página de buscador y un código para incrustarlo en una web.

## Ejemplo práctico

Caso: quieres un buscador que solo consulte dos webs de referencia, `example.com` y `example.org`.

1. Entra en [programmablesearchengine.google.com](https://programmablesearchengine.google.com) con tu cuenta de
   Google.
2. Pulsa **Añadir** para crear un buscador.
3. En «Sitios que se van a buscar», añade `example.com` y `example.org`.
4. Ponle un nombre y pulsa **Crear**.
5. Abre la página pública del buscador y prueba una búsqueda: solo salen resultados de esos dos dominios.
6. Si quieres usarlo en una web, copia el código para incrustarlo que te da el panel.

Crear un buscador exige iniciar sesión, así que aquí no se muestra una salida; estos son los pasos.

## Requisitos y limitaciones

- Es gratis con anuncios; se puede pagar para quitarlos.
- **Atención al calendario**: la API de Custom Search JSON, la que usan los programas, está cerrada a clientes
  nuevos y los actuales tienen hasta el **1 de enero de 2027** para migrar. Su plan gratuito era de 100 consultas
  al día. Google lo recoge en su documentación.
- Los resultados no son idénticos a los de google.com.

## Errores frecuentes

- **No aparece «buscar en toda la web»** → crea el buscador con una lista de sitios; la búsqueda en toda la web depende de lo que Google ofrezca en su panel.
- **La API devuelve 403 en una cuenta nueva** → la API está cerrada a nuevos clientes.
- **Faltan resultados de un sitio** → la web puede no estar bien indexada por Google; prueba con `site:` en Google.

## Alternativas

Si te basta con buscar a mano en varias webs, un buscador general con operador `site:` como
Brave Search hace lo mismo sin cuenta. Para literatura académica, mira
BASE.
