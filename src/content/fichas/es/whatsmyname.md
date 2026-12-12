---
titulo: "WhatsMyName"
descripcion: "Comprueba en cientos de webs si existe un nombre de usuario. Proyecto cerrado en 2026: sus datos siguen libres, pero ya no se actualizan."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

WhatsMyName es una lista abierta que dice cómo comprobar si un **nombre de usuario** existe en cientos de webs:
redes sociales, foros, plataformas de juegos o de programación. Para cada web guarda qué dirección hay que
consultar y cómo distinguir la respuesta de «esta cuenta existe» de la de «no existe».

Con esa lista funcionan varias herramientas. La más conocida es la web **whatsmyname.app**, de OSINT Combine:
escribes un usuario y te devuelve en qué sitios aparece, con enlace a cada perfil.

Sirve para:

- Saber en qué servicios está registrado **tu propio** usuario y cerrar las cuentas que ya no usas.
- Comprobar si un alias que vas a usar está libre o lo tiene otra persona en otras webs.
- En una investigación, obtener **pistas** de dónde mirar después, siempre verificándolas a mano.

**Ojo: el proyecto cerró el 9 de noviembre de 2026.** Su autor archivó el repositorio y la lista se quedó en 691
webs. Los datos siguen disponibles con licencia libre (CC BY-SA 4.0), pero nadie los actualiza, así que cada mes
habrá más falsos positivos y negativos.

## Instalación

No hay que instalar nada: entra en [whatsmyname.app](https://whatsmyname.app), escribe el usuario (hasta 10,
uno por línea) y pulsa buscar. La web pide aceptar cookies para funcionar.

Si prefieres la terminal, hay programas de terceros que usan la misma lista (Naminter, Blackbird…). No son del
proyecto: comprueba su repositorio antes de instalarlos.

## Ejemplo práctico

Para entender qué hace por dentro, reproducimos a mano una de sus comprobaciones. La lista tiene esta entrada para
Codeberg (resumida):

```json
{
  "name": "Codeberg",
  "uri_check": "https://codeberg.org/api/v1/users/{account}",
  "e_code": 200, "e_string": "\"id\":",
  "m_code": 404, "m_string": "user redirect does not exist"
}
```

- `e_code` y `e_string`: código y texto que aparecen cuando la cuenta **existe**.
- `m_code` y `m_string`: los que aparecen cuando **no existe**.

Probamos con el usuario ficticio `osintbook_demo`:

```bash
curl -s -w '\nHTTP %{http_code}\n' https://codeberg.org/api/v1/users/osintbook_demo
```

Respuesta real de la prueba:

```text
{"message":"user redirect does not exist [name: osintbook_demo]","url":"https://codeberg.org/api/swagger"}
HTTP 404
```

Coinciden el código 404 y el texto de «no existe», así que WhatsMyName marcaría Codeberg como **no encontrado**.
La web hace lo mismo con todos los sitios a la vez y te deja filtrar por categorías (social, juegos, programación…)
y exportar los resultados.

## Requisitos y limitaciones

- **Proyecto sin mantenimiento** desde noviembre de 2026: las webs cambian y sus detecciones fallarán cada vez más.
- Que un usuario exista en una web **no prueba que sea la misma persona**. Los alias comunes dan muchos aciertos
  que no tienen nada que ver entre sí.
- Algunas webs bloquean las consultas automáticas y aparecen como «no encontrado» aunque la cuenta exista.
- Al abrir los enlaces de los resultados, tu navegador visita esas webs directamente: tenlo en cuenta si no quieres
  dejar rastro.

## Errores frecuentes

- **La web no busca nada** → no has aceptado las cookies que necesita para funcionar, o un bloqueador de anuncios
  corta sus peticiones.
- **Aparecen resultados en la pestaña de falsos positivos** → la web respondió algo que no encaja ni con «existe»
  ni con «no existe». Ábrelo a mano para salir de dudas.
- **Un perfil que sabes que existe no aparece** → la web cambió desde la última actualización de la lista o bloquea
  las comprobaciones. Prueba con Sherlock o Maigret, que usan sus propias detecciones.

## Alternativas

WhatsMyName es la forma más rápida de hacer una primera búsqueda sin instalar nada. Como ya no se actualiza,
contrasta los resultados con Sherlock (programa de terminal, muy mantenido) o con Maigret, que además recoge datos
de los perfiles que encuentra.
