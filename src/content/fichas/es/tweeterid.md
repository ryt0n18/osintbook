---
titulo: "TweeterID"
descripcion: "Convierte un nombre de usuario de X (antes Twitter) en su ID numérico, y al revés. El ID se mantiene aunque la cuenta cambie de nombre."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

TweeterID es un convertidor sencillo. Escribes un nombre de usuario de X, como `@usuario`, y te devuelve el ID
numérico de la cuenta. También funciona al revés: escribes un ID y te devuelve el nombre.

El ID es el dato útil. La propia web recuerda que no cambia aunque la cuenta cambie de nombre. En una
investigación sirve para:

- Seguir una cuenta cuando su nombre de usuario ha cambiado: el ID sigue siendo el mismo.
- Averiguar a qué cuenta corresponde un ID que aparece en un enlace o en un documento.
- Comprobar que dos nombres apuntan a la misma cuenta.

No muestra nada más de la cuenta: ni biografía, ni publicaciones, ni seguidores.

## Instalación

No se instala. Abre tweeterid.com, escribe el nombre de usuario o el ID en el cuadro y pulsa convertir.

## Ejemplo práctico

Tienes un ID numérico de un registro y quieres saber a qué cuenta corresponde. Escribe el ID `783214` y pulsa
convertir. El resultado de nuestra prueba del 12/12/2026 fue `@x`, la cuenta oficial de X.

Para el caso contrario, escribe un nombre de usuario. Si el nombre no existe, la web muestra un mensaje de error.
Ese mensaje no prueba nada por sí solo: puede significar que el nombre está mal escrito o que la cuenta ya no
existe. Revisa la ortografía antes de sacar conclusiones.

## Requisitos y limitaciones

- Solo convierte. Para ver la cuenta, tendrás que abrir su perfil en X.
- Si la cuenta ya no existe o el nombre está libre, no hay conversión.
- La web muestra publicidad.
- Es un servicio de terceros sin documentación de uso. Si necesitas convertir muchos nombres, la API oficial de X
  es la opción seria, con sus propias condiciones y costes (ver los tutoriales).

## Errores frecuentes

- **Aparece un error al escribir un nombre** → comprueba la ortografía, sin espacios ni caracteres raros. Si sigue
  fallando, la cuenta puede no existir.
- **Un ID no convierte** → un ID solo tiene cifras. Quita letras, espacios o la palabra «ID» si la has copiado con ella.
- **El nombre que sale no coincide con el que buscabas** → las cuentas cambian de nombre. Usa el ID para confirmar
  la cuenta.

## Alternativas

La API oficial de X tiene una consulta por nombre de usuario que devuelve el ID. Requiere credenciales de desarrollador
y tiene coste según el uso. Hay otros convertidores gratuitos que hacen lo mismo; compara sus resultados con el
del ID original antes de confiar en ellos.
