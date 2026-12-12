---
titulo: "Lynxio OSINT"
descripcion: "Plataforma de pago para investigar identidades, correos, teléfonos y empresas, con acceso bajo solicitud. Úsala para tu propia exposición. Riesgo alto."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Lynxio es una plataforma de investigación en línea dirigida a equipos de fraude, investigación y cumplimiento
normativo. Su agente automático sigue pistas y redacta un informe con un veredicto y, para cada hallazgo, la fuente
de la que sale. Incluye también un análisis de fotos, llamado PixTrace, que valora si una imagen parece auténtica
y de dónde pudo tomarse.

Según su web, busca **identidades en línea** (correos, nombres de usuario, teléfonos y cuentas vinculadas), **filtraciones
de datos**, **empresas y dominios** en registros oficiales, **actividad en blockchain** e imágenes.

El uso legítimo que describe la propia plataforma es investigar fraude o cumplir obligaciones de diligencia. Para
una persona o una pequeña organización, el más útil es **comprobar la exposición propia**: qué correos, teléfonos o
filtraciones están asociados a tu organización.

## Instalación

No hay instalación. Se usa desde [lynxio.io](https://lynxio.io/), en el navegador. El acceso es **bajo solicitud**:
según la web, pasas un paso de verificación y una prueba antes de recibir un presupuesto.

## Ejemplo práctico

Caso: quieres saber qué datos de tu organización aparecen en filtraciones conocidas. Usamos `ejemplo.test`, un dominio
reservado.

1. Pide acceso desde la web y completa la verificación que te pidan.
2. Con la prueba activa, introduce el dominio de tu organización (`ejemplo.test` en el ejemplo).
3. Revisa el informe: qué correos aparecen, en qué filtraciones y con qué fuente. Para cada uno, decide si hay que
   cambiar contraseñas o avisar a los afectados.
4. Guarda el informe junto con la fecha. Si repites la búsqueda más adelante, podrás comparar.

**No mostramos salida:** el acceso requiere solicitud y pago, y no hemos usado datos reales.

## Requisitos y limitaciones

- **Pago** y acceso **bajo solicitud**. La web no publica precios; los da después de la prueba.
- No hay repositorio público ni documentación técnica. El pie de la web habla de «código abierto», pero no enlaza
  ningún código, así que esa afirmación no se ha podido comprobar.
- Su web dice que solo usa fuentes públicas y legales, y que exige un motivo legítimo para usarla. Eso no evita que
  los resultados contengan datos de personas.
- Los informes pueden incluir correos, teléfonos y perfiles de terceros. Si los guardas, tratas datos personales.
- **Riesgo alto.** Lo que muestra puede ser sensible. No lo uses para localizar a personas concretas que no sean de
  tu organización ni para acosar a nadie.

## Errores frecuentes

- **No consigues acceso** → la plataforma se reserva el acceso tras su proceso de solicitud. Pregunta directamente a su equipo.
- **Un resultado no es tuyo** → puede tratarse de un homónimo o de una coincidencia. Comprueba la fuente antes de actuar.
- **El informe incluye un dato que te afecta a ti** → la web ofrece una vía para pedir la retirada de datos. Úsala antes de contactar con terceros.

## Alternativas

Para comprobar filtraciones de tus correos sin pagar, mira Have I Been Pwned. Si necesitas relacionar datos en un
grafo, Maltego es la referencia habitual.
