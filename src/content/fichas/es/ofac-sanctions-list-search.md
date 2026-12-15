---
titulo: "OFAC Sanctions List Search"
descripcion: "Buscador oficial de la OFAC (Tesoro de EE. UU.) en sus listas de sanciones, con coincidencias aproximadas. Gratis y sin cuenta."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

OFAC Sanctions List Search es la herramienta oficial del Departamento del Tesoro de Estados Unidos para buscar nombres
en sus listas de sanciones. La lista principal es la de Nacionales Especialmente Designados y Personas Bloqueadas
(SDN), y la herramienta también consulta otras listas de la misma agencia.

En una investigación sirve para:

- Comprobar si una persona, empresa, buque o aeronave aparece en una lista de sanciones de EE. UU.
- Encontrar coincidencias aunque el nombre esté mal escrito, porque la búsqueda es aproximada.
- Descargar las listas completas si necesitas trabajar con ellas en tu propio sistema.

La propia OFAC avisa de que es una ayuda y no sustituye la debida diligencia de quien la usa.

## Instalación

No hay nada que instalar. Abre [sanctionssearch.ofac.treas.gov](https://sanctionssearch.ofac.treas.gov/) en el navegador.
Para trabajar con las listas en un programa, descárgalas desde la misma web de la OFAC.

## Ejemplo práctico

Un proveedor se llama `Ejemplo Import Trading` y quieres saber si aparece en alguna lista:

1. En el campo **Nombre**, escribe `Ejemplo Import Trading`.
2. En **Lista**, deja «Todas» para buscar en todas las listas.
3. Ajusta el **umbral de coincidencia**: cuanto más bajo, más resultados, con más ruido. Empieza con un valor alto y baja
   poco a poco si no aparece nada.
4. Si hay coincidencias, abre cada una y compara el país, la dirección, la fecha de nacimiento o el identificador con
   los datos de tu proveedor.
5. Guarda la fecha de la consulta y las coincidencias revisadas, como prueba de que lo comprobaste.

Este ejemplo no muestra salida porque el nombre es inventado.

## Requisitos y limitaciones

- No pide cuenta ni cobra por usarla.
- Solo consulta las listas de la OFAC de Estados Unidos. Otros países y organismos tienen sus propias listas.
- La herramienta no guarda historial: refleja las listas en el momento de la consulta. Los nombres retirados no aparecen.
- El umbral de coincidencia lo decide quien usa la herramienta. La OFAC no recomienda uno concreto.

## Errores frecuentes

- **Ningún resultado con un nombre que sabes que está en la lista** → baja el umbral de coincidencia o prueba el nombre
  sin acentos y en otro orden.
- **Demasiados resultados que no tienen nada que ver** → sube el umbral y filtra por tipo (persona, empresa, buque).
- **Un nombre en alfabeto no latino no aparece** → busca también su transliteración al alfabeto latino.
- **Quieres automatizar la comprobación** → descarga las listas oficiales con su periodicidad, en lugar de consultar la
  web una a una.

## Alternativas

OpenSanctions reúne listas de sanciones de muchos países y añade personas con cargo público, con una API para cribar
nombres en lote. Las listas de la Unión Europea y las de Reino Unido se consultan en sus propias webs oficiales.
