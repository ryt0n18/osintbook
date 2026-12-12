---
titulo: "Fake Name Generator"
descripcion: "Generador de identidades inventadas (nombre, dirección, teléfono, fecha de nacimiento) para probar formularios y aplicaciones sin usar datos reales."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Fake Name Generator crea **identidades inventadas**: nombre, dirección, teléfono, fecha de nacimiento y otros
campos, en muchos idiomas y países. Su propia página de uso responsable lo explica así: las personas que genera
no existen, para que los datos reales se queden fuera de pruebas, clases y demos.

Sirve para tener datos de prueba realistas sin tocar los de nadie:

- probar formularios de registro y las validaciones de tu propia aplicación;
- rellenar bases de datos de desarrollo y demos;
- comprobar cómo se escriben nombres y direcciones en cada país.

El riesgo está en el uso contrario: una identidad inventada para engañar a un servicio real, abrir cuentas a
nombre de otra persona o hacerse pasar por alguien. Esa parte queda fuera de esta ficha.

## Instalación

No se instala. Se usa desde el navegador, en [fakenamegenerator.com](https://www.fakenamegenerator.com). El
generador básico no pide cuenta.

Si quieres guardar identidades, descargar lotes o usar la API, la web pide iniciar sesión con Google, GitHub o
Microsoft. La API devuelve las identidades en formato JSON y, según la propia web, admite 100 peticiones gratuitas
al día.

## Ejemplo práctico

Quieres comprobar que el formulario de registro de tu aplicación de prueba, que se ejecuta en
`http://localhost:3000`, acepta nombres con acentos y `ñ` y rechaza los campos vacíos.

1. Abre el generador y pide una identidad aleatoria.
2. Copia el nombre y los apellidos en el formulario. Usa la dirección y el teléfono generados solo si tu formulario
   los pide para validar el formato.
3. Para el correo, **no uses el que genera la web**: usa una dirección del dominio reservado, como
   `ana@example.com`. Así no escribes en la bandeja de nadie.
4. Repite con identidades de otros países para probar caracteres y formatos: apellidos compuestos, `Ñ`, acentos.
5. Anota qué campos fallan y por qué.

Para teléfonos, dominios e IP de prueba, la web tiene una sección de **datos de prueba seguros**: números, dominios
e IP que no llegan a nadie. Son más apropiados que los generados al azar.

## Requisitos y limitaciones

- El generador básico no necesita cuenta. Las funciones de cuenta, la API y los lotes grandes tienen límites, y
  parte del uso intensivo es de pago.
- Una identidad inventada puede coincidir por casualidad con el nombre de una persona real. No la trates como si
  fuera de alguien.
- Lo que escribes en la web pasa por sus servidores. No introduzcas datos reales en ella.

## Errores frecuentes

- **El formulario rechaza el teléfono generado** → el formato cambia según el país. Pide una identidad del país que
  espera tu formulario, o usa los datos de prueba seguros.
- **El correo generado ya existe o rebota** → usa una dirección de `example.com`, distinta para cada prueba.
- **Te piden cuenta para descargar** → eso corresponde a los lotes y a la API. El generador de una identidad no la
  necesita.

## Alternativas

Para pruebas automatizadas conviene una librería que genere los datos dentro de tu propio código, como Faker, en
lugar de depender de una web externa. Para una prueba manual de formularios, el generador basta.
