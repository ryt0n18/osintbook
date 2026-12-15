---
titulo: "OpenCorporates"
descripcion: "Base de datos abierta de empresas de más de 140 jurisdicciones, tomada de registros oficiales: nombre, número, estado, dirección y cargos."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

OpenCorporates es una **base de datos pública de empresas** que reúne en un solo sitio los datos de los registros
mercantiles oficiales de más de 140 jurisdicciones (países, estados de EE. UU., provincias de Canadá…). En vez de
visitar el registro de cada país, buscas una vez y ves de dónde sale cada dato.

De una empresa suele mostrar el nombre, el número de registro, la fecha de constitución, si está activa o disuelta,
el domicilio social, el tipo de sociedad y, cuando el registro lo publica, sus **cargos** (administradores,
directores). También permite buscar por persona en el apartado de cargos.

Es útil para:

- Comprobar que una empresa existe y en qué estado está antes de contratar o pagarle.
- Seguir el rastro de una empresa a sus filiales o a otras compañías con los mismos administradores.
- Contrastar un nombre mercantil con el registro oficial, que es la fuente de verdad.

Viene del mundo del periodismo de investigación y del cumplimiento normativo. Se usa desde la web y desde una API.

## Instalación

No se instala nada: entra en [opencorporates.com](https://opencorporates.com) y busca por nombre de empresa. La web
tiene inicio de sesión y algunas búsquedas pueden pedir cuenta. La API pide siempre una clave.

## Ejemplo práctico

Caso: vas a contratar a un proveedor extranjero y quieres confirmar que existe y qué estado tiene. Aquí no se
muestra una salida (el servicio bloquea las consultas automáticas y la API exige clave); estos son los pasos.

1. Entra en la web y busca el nombre de la empresa.
2. Abre un resultado. Mira el **número de registro** y la **jurisdicción** (por ejemplo `gb` para Reino Unido):
   esos dos datos identifican la empresa sin ambigüedad.
3. Fíjate en la **fuente** que indica el propio registro de OpenCorporates y en la fecha de la última actualización.
   Después, abre el registro oficial enlazado para confirmar los datos allí.
4. Pasa a los cargos y comprueba si alguno aparece en otras empresas. Dos nombres iguales no son la misma persona
   hasta que lo confirmas con otra fuente.

Con una clave de API, la ficha de una empresa tiene la dirección `https://api.opencorporates.com/companies/<jurisdicción>/<número>`
y devuelve los mismos datos en JSON.

## Requisitos y limitaciones

- Los datos son tan buenos como el registro de cada país. Unos publican mucho (cargos, historial) y otros casi nada;
  hay una lista de registros con el número de empresas y cargos de cada uno.
- La API siempre pide clave. Según su página de precios, los planes de pago empiezan en 2 250 £ al año; el acceso
  gratuito a gran escala es para periodistas, ONG, universidades y proyectos de interés público que lo soliciten.
- Los datos pueden estar retrasados respecto al registro oficial. Para algo importante, confirma en el original.
- Los **cargos** son datos de personas físicas, aunque salgan de un registro público. Úsalos para comprobar a
  quién tienes delante en un trato o una investigación legítima, no para perfilar a personas.
- No muestra los **titulares reales** (quién controla de verdad la empresa) salvo que el registro lo publique.

## Errores frecuentes

- **No encuentro la empresa** → prueba variantes del nombre (con o sin «S.L.», «Ltd»…) o busca por número de
  registro y jurisdicción. Puede que su país no esté cubierto.
- **Dos empresas con el mismo nombre** → compara el número de registro y el domicilio, no solo el nombre.
- **La API contesta «Invalid Api Token»** → falta la clave o está mal copiada. Sale de tu cuenta.
- **La empresa figura como «Active» pero parece abandonada** → el estado es el que dice el registro. Una empresa
  puede estar activa sin tener actividad real.

## Alternativas

Para países concretos, el registro mercantil oficial es la fuente primaria y suele ser gratuito. OpenCorporates
sirve para saltar entre muchos países desde un punto. Si ya trabajas con Maltego, incluye una conexión para
consultar OpenCorporates dentro de tus grafos.
