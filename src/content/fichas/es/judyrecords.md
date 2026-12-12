---
titulo: "judyrecords: buscador de causas judiciales de EE. UU."
descripcion: "Buscador de causas de tribunales de EE. UU. con cientos de millones de expedientes. Útil para investigar litigios; cuidado con los datos de terceros."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

judyrecords es un buscador de causas judiciales de Estados Unidos. Se presenta como un índice de más de 700 millones de
casos de tribunales de todo el país. Permite buscar por nombre de parte, tipo de caso, tribunal o texto, con operadores
como comillas, AND, OR, NOT o la proximidad entre palabras.

Sirve para investigar litigios, seguir la jurisprudencia de un tema o comprobar que una demanda pública existe. Abogados,
periodistas e investigadores lo usan como punto de partida, y después van al expediente oficial.

El riesgo está en los nombres. Las causas incluyen a demandantes, demandados, víctimas o testigos, y que alguien aparezca
en una causa no quiere decir que sea culpable de nada. El propio sitio avisa de que un resultado no implica que el
registro sea de la persona buscada. Tampoco es un informe de antecedentes: no lo uses para decidir sobre empleo,
crédito, seguros o vivienda.

## Instalación

No hay que instalar nada. Entra en judyrecords.com y escribe tu búsqueda. La página /info explica los operadores y
la sintaxis. La web tiene también una API, descrita en su propia documentación.

## Ejemplo práctico

Un caso de uso defensivo es revisar si tu empresa aparece como parte en alguna causa. Usamos un nombre ficticio:

1. Busca el nombre exacto entre comillas: `"Ejemplo Consulting LLC"`.
2. Acota la búsqueda con un operador de exclusión, por ejemplo `"Ejemplo Consulting LLC" AND contract -patent`.
3. Revisa tipo de caso, tribunal y fecha de cada resultado.
4. Si encuentras una causa que te afecta, consulta el expediente en el tribunal correspondiente, no solo en el agregador.

## Requisitos y limitaciones

- Solo causas de EE. UU. No todos los tribunales publican en línea, y algunos solo permiten consulta presencial.
- Los datos pueden estar incompletos o desactualizados. Un resultado no equivale al expediente oficial.
- No sustituye a los registros del tribunal ni sirve como informe de antecedentes.
- La web está en inglés.

## Errores frecuentes

- **Demasiados resultados** → usa comillas, fechas o el tipo de caso. Los nombres comunes generan mucho ruido.
- **Una causa parece ser de otra persona** → compara datos (ciudad, fecha, número de caso) con el expediente oficial.
- **No aparece una causa que sabes que existe** → no aparecer no significa que no exista. Puede no estar digitalizada.

## Alternativas

PACER es el sistema oficial de consulta de causas federales, y CourtListener es otro buscador de expedientes. Para jurisprudencia, Caselaw Access
Project. Para cualquier caso concreto, la fuente válida es siempre el expediente del tribunal.
