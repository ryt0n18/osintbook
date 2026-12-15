---
titulo: "OpenSanctions"
descripcion: "Base abierta de sanciones, personas expuestas políticamente y empresas, con buscador web y API para cruzar nombres. Gratis para uso no comercial."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

OpenSanctions agrega en una sola base de datos listas de sanciones, personas con cargo público o expuestas
políticamente (PEP) y entidades relacionadas, procedentes de cientos de fuentes. Cada registro indica de qué
lista viene y por qué aparece. Lo usan equipos de cumplimiento normativo, periodistas e investigadores.

En una investigación sirve para:

- Comprobar si una persona o empresa aparece en alguna lista de sanciones.
- Identificar si una persona tiene un cargo público o un vínculo con alguien sancionado.
- Revisar el historial de una entidad: nombres anteriores, identificadores y relaciones con otras entidades.

El código que genera los datos es libre (licencia MIT). Los datos tienen su propia licencia, CC BY-NC 4.0: uso no
comercial libre y licencias de pago para empresas.

## Instalación

No hay nada que instalar para el buscador: entra en [opensanctions.org](https://www.opensanctions.org/) y usa la
búsqueda de entidades o la herramienta de cribado. Para integrarlo en un programa, la API se usa con una clave que
se obtiene registrándose.

## Ejemplo práctico

Un colega te pide revisar a un posible socio, `Ana Ejemplo`, con correo `ana@example.com`, antes de firmar un acuerdo.
Haces una revisión en la web:

1. Entra en la herramienta de cribado y escribe el nombre completo, sin abreviar.
2. Revisa cada coincidencia: fíjate en la fecha de nacimiento, el país y el cargo, porque los homónimos son frecuentes.
3. Abre la ficha de la coincidencia que te interese. Verás las listas de origen, los programas de sanciones y las
   entidades relacionadas.
4. Anota la fuente de cada dato y la fecha de la consulta.

La API hace lo mismo desde un programa: el punto `/match` devuelve candidatos con una puntuación, y el campo
`topics` explica el motivo de cada coincidencia (sanción, cargo público `role.pep`, asociado `role.rca`).

Este ejemplo no muestra salida, porque el resultado depende de la persona consultada.

## Requisitos y limitaciones

- La búsqueda web no exige cuenta. Para uso comercial hacen falta licencias de pago, y la API tiene créditos de pago.
- Un resultado es un candidato, no una confirmación: hay homónimos y datos antiguos.
- Ver una coincidencia no equivale a una sanción vigente. Comprueba siempre la fuente oficial de la lista.
- Los datos del ejemplo son ficticios; cuando trabajes con personas reales, limita la consulta a lo necesario.

## Errores frecuentes

- **Demasiadas coincidencias** → escribe el nombre completo y añade datos (fecha de nacimiento, país) para filtrar.
- **Ninguna coincidencia y sospecha de error** → prueba variantes del nombre, por ejemplo con el orden invertido o
  sin acentos. Un resultado vacío no prueba que alguien esté limpio.
- **La API responde con error de autenticación** → revisa que la clave esté bien copiada y activa.
- **Confusión entre lista y PEP** → una PEP no está sancionada. Mira el campo de temas para saber por qué aparece.

## Alternativas

OFAC Sanctions List Search consulta solo las listas de sanciones de Estados Unidos, sin personas con cargo público.
Para empresas, OpenCorporates y los registros oficiales de cada país dan los datos de constitución y los
administradores.
