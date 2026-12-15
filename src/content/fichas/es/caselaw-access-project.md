---
titulo: "Caselaw Access Project"
descripcion: "Archivo gratuito de sentencias de tribunales de EE. UU. digitalizado por la biblioteca de Derecho de Harvard. Su búsqueda y su API se retiran."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

El Caselaw Access Project es un proyecto de la biblioteca Innovation Lab de la Facultad de Derecho de Harvard. Digitalizó volúmenes impresos de jurisprudencia de Estados Unidos, de tribunales estatales y federales, y los ofrece gratis al público. La biblioteca habla de más de seis millones y medio de resoluciones.

En una investigación sirve para localizar sentencias. Si una noticia menciona un pleito, puedes buscar la resolución para ver qué decidió el tribunal y cómo lo razonó. También sirve para comprobar si una persona, empresa o asunto aparece en decisiones judiciales antiguas de un estado concreto.

Es un archivo de resoluciones, no un registro de procedimientos en curso. Para los expedientes activos de tribunales federales, la herramienta indicada es [PACER](https://pacer.uscourts.gov).

## Instalación

No hay que instalar nada. La web está en [case.law](https://case.law) y no pide cuenta. Para trabajar con muchos casos a la vez, el proyecto publica los datos en bruto en [static.case.law](https://static.case.law/), para descargarlos.

El código de la herramienta de carga de datos está en un repositorio de GitHub, archivado desde 2024. No hace falta para consultar.

## Ejemplo práctico

Imagina que en una noticia aparece una demanda contra una empresa ficticia, «Ejemplo Logistics LLC», y quieres ver si hay sentencias anteriores sobre el mismo tipo de conflicto en el mismo estado:

1. Abre case.law y usa el buscador de la web con el nombre de la empresa entre comillas, para buscar la frase exacta.
2. Si la web ofrece filtros, acota por jurisdicción (el estado o el tribunal federal) y por fecha.
3. Abre cada resolución y anota el tribunal, la fecha y la referencia de cita (la cifra del tipo «123 F.3d 456»).
4. Si la sentencia es relevante, cítala con su referencia y no con el nombre de la noticia.

Esta ficha no incluye salida: el ejemplo usa una empresa ficticia.

## Requisitos y limitaciones

- Gratis y sin cuenta.
- Son resoluciones digitalizadas a partir de volúmenes impresos. Úsalas como fuente de la decisión y compruébala en la versión oficial del tribunal o en su publicación si vas a citarla en un documento jurídico.
- La biblioteca anunció en 2024 que la búsqueda y la API se retiran, porque sus casos ya están en CourtListener. La API y la búsqueda pueden dejar de funcionar sin aviso.
- El repositorio del código está archivado; su último cambio es de septiembre de 2024.

## Errores frecuentes

- **La búsqueda no devuelve lo que esperas** → según anunció la biblioteca en 2024, la búsqueda de la web se retira. Prueba con [CourtListener](https://www.courtlistener.com), que incluye las sentencias de este archivo.
- **La API deja de responder** → la biblioteca anunció su retirada. Para un uso continuo, usa los datos en bruto o CourtListener.
- **No encuentras una sentencia por el nombre de las partes** → busca por la referencia de cita o por palabras del asunto. Los nombres aparecen escritos de forma distinta según la edición.

## Alternativas

[CourtListener](https://www.courtlistener.com) es el sucesor natural: la misma biblioteca indica que incorpora todos los casos del proyecto, y además tiene buscador y API propios. Para expedientes federales en curso y documentos de un caso, [PACER](https://pacer.uscourts.gov) es la fuente oficial, aunque es de pago.
