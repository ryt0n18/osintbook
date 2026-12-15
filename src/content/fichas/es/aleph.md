---
titulo: "Aleph"
descripcion: "Buscador de documentos de OCCRP para investigaciones. Software libre sin mantenimiento desde enero de 2026; su instancia exige aprobación."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Aleph es una plataforma de búsqueda para documentos (PDF, Word, HTML) y datos estructurados (CSV, hojas de cálculo,
bases de datos) creada por la organización periodística OCCRP. Permite buscar a la vez en miles de documentos y cruzar
nombres de personas y empresas con listas de vigilancia o con otros conjuntos de datos.

En una investigación sirve para:

- Buscar un nombre o una empresa dentro de una colección de documentos, incluso en PDF escaneados gracias al OCR.
- Filtrar resultados por tipo de documento, fecha, país u origen.
- Cruzar entidades de tus propios datos con otras colecciones a las que tengas acceso.

**Estado del proyecto.** OCCRP ha dejado de mantener el código abierto de Aleph: el soporte terminó el 31 de diciembre
de 2025 y la organización ha pasado a una plataforma nueva, Aleph Pro. Lo que describimos aquí corresponde a la
documentación existente, que puede no coincidir con la versión que uses.

## Instalación

Aleph no se instala para un uso normal: se entra en la instancia de OCCRP con una cuenta aprobada. Si quieres una
copia propia, el código está publicado en GitHub con su licencia MIT, pero su mantenimiento ha terminado. La
documentación de instalación para desarrolladores está en [docs.aleph.occrp.org](https://docs.aleph.occrp.org/).

## Ejemplo práctico

Tienes una carpeta de documentos de una investigación ficticia sobre una empresa `Ejemplo Comercial S.L.` (empresa
inventada) y quieres localizar todas las menciones a una persona de referencia, `Ana Ejemplo`, con su correo
`ana@example.com`:

1. Escribe el nombre entre comillas en la barra de búsqueda superior, para buscar la frase exacta.
2. Usa `+` para exigir otra palabra y `-` para excluir una: `"Ana Ejemplo" +Madrid -Lisboa`.
3. En el menú lateral, filtra por tipo de dato o por colección, y revisa el número de coincidencias de cada filtro.
4. Abre un resultado para ver el texto resaltado en amarillo y guarda los documentos relevantes en marcadores.
5. Si quieres seguir el asunto, crea una alerta desde el botón que aparece al escribir un término.

Este ejemplo no muestra salida porque depende de tener acceso a una colección.

## Requisitos y limitaciones

- Hace falta cuenta, y el acceso a las colecciones depende de los conjuntos de datos que te asignen.
- El software libre está sin mantenimiento. Los fallos o cambios de la versión de OCCRP ya no tienen respuesta en el
  proyecto de código.
- Los marcadores solo se guardan en el navegador; para conservarlos, descárgalos.
- La documentación pública es de la etapa anterior y puede no coincidir con Aleph Pro.

## Errores frecuentes

- **No aparece ningún resultado** → prueba variantes del nombre (con y sin tildes, abreviaturas, orden distinto).
- **Demasiados resultados** → usa comillas para la frase exacta y filtra por colección o por tipo de dato.
- **Un documento escaneado no se encuentra** → puede que el OCR no lo haya procesado todavía; busca de nuevo más tarde.
- **Un ejemplo de la documentación no funciona** → es probable que describa la versión antigua. Consulta la ayuda de
  tu cuenta.

## Alternativas

Para empresas, OpenCorporates y los registros oficiales de cada país son fuentes más directas y con datos verificables.
Maltego permite relacionar entidades de varias fuentes en un mismo gráfico.
