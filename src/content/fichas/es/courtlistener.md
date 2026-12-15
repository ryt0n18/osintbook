---
titulo: "CourtListener"
descripcion: "Buscador gratuito de sentencias y expedientes federales de EE. UU., con alertas y API. Lo mantiene la organización Free Law Project."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

CourtListener es un buscador jurídico gratuito de la organización sin ánimo de lucro Free Law Project. Reúne sentencias de tribunales federales y estatales de Estados Unidos y, a través de su archivo RECAP, documentos de expedientes de tribunales federales que alguien ha subido al sistema. Incluye también un sistema de alertas para avisarte cuando aparecen resultados nuevos.

En una investigación sirve para localizar pleitos y resoluciones, para seguir si aparece algo nuevo sobre una empresa o un asunto, y para hacer búsquedas repetibles desde un programa mediante su API. La biblioteca de Harvard indica además que incorpora todos los casos del [Caselaw Access Project](https://case.law), así que sirve de sucesor a ese archivo.

Los documentos de expedientes contienen datos de personas. Tenlo en cuenta antes de guardar o compartir lo que encuentres.

## Instalación

No hay que instalar nada para usar la web, en [courtlistener.com](https://www.courtlistener.com). Para el acceso programático, la API necesita un **token** de tu perfil. Crear la cuenta y generar el token son pasos tuyos; esta ficha no los hace por ti.

Con el token, la documentación oficial indica que la cabecera de autenticación lleva la palabra `Token`, un espacio y la clave. Un ejemplo de consulta a la API de búsqueda, con un marcador en lugar de la clave real:

```bash
curl -H "Authorization: Token TU_TOKEN" "https://www.courtlistener.com/api/rest/v4/search/?q=%22Ejemplo%20Logistics%22"
```

Esta ficha no incluye la salida de esa consulta: no se ha ejecutado con un token real. Las rutas y la cabecera son las de la documentación de la API.

## Ejemplo práctico

Imagina que quieres seguir si aparecen nuevas demandas contra una empresa ficticia, «Ejemplo Logistics LLC»:

1. En la web, busca el nombre entre comillas para buscar la frase exacta, y elige si quieres opiniones (sentencias) o expedientes.
2. Revisa los resultados y, si te sirven, crea una alerta sobre esa misma búsqueda para recibir los casos nuevos.
3. Si necesitas repetir la búsqueda cada semana, hazlo con la API y tu token, siguiendo la documentación para no superar los límites de peticiones.

Usa las alertas para seguir empresas o asuntos, no para vigilar a una persona concreta.

## Requisitos y limitaciones

- La búsqueda web no necesita cuenta. El acceso por API sí, con un token personal.
- La documentación de la API fija límites de peticiones por minuto, por hora y por día para usuarios con token. Consulta la cifra vigente en la documentación antes de diseñar un proceso automático.
- Los documentos de expedientes (RECAP) dependen de lo que han subido otros usuarios: puede faltar parte del expediente o haber documentos que no estén.
- Cubre tribunales de Estados Unidos. Para el texto oficial de un expediente federal, la fuente es [PACER](https://pacer.uscourts.gov).
- Contiene datos personales de partes y testigos. Úsalo para investigar lo público de un caso, no para acosar a nadie.

## Errores frecuentes

- **La API responde 401** → el token falta, está mal escrito o la cabecera no lleva la palabra `Token` delante.
- **La API responde 429** → has superado el límite de peticiones. Espera al siguiente periodo y reduce el ritmo.
- **No aparece un documento de un expediente** → el archivo RECAP solo tiene lo que alguien subió. Consulta el expediente oficial en PACER si necesitas la versión completa.
- **Demasiados resultados** → acota la búsqueda con comillas, con el tribunal o con un rango de fechas.

## Alternativas

[PACER](https://pacer.uscourts.gov) es la fuente oficial de los expedientes federales, aunque cobra por página. El [Caselaw Access Project](https://case.law) recoge sentencias antiguas y gratuitas, pero su búsqueda se retira: para la mayoría de consultas, CourtListener es el punto de partida.
