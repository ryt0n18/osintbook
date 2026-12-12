---
titulo: "This Person Does Not Exist"
descripcion: "Web que muestra una foto de una persona que, según su nombre, no existe. Sirve para maquetas internas, pero su dueño ya ofrece el dominio a la venta."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

This Person Does Not Exist es una web sencilla: cada vez que la cargas, muestra la foto de **un rostro de persona**
que, según su propio nombre, no existe. No pide datos ni cuenta. Por eso se usa para maquetas, presentaciones o
pruebas en las que hace falta una foto de perfil sin tomarla de una persona real.

Tiene también un uso delicado: una foto de alguien que no existe puede servir para crear perfiles falsos, con los
que engañar a otras personas o suplantar identidades. Por eso conviene conocer la herramienta, pero usarla solo en
entornos de prueba internos.

## Instalación

No se instala. Se usa desde el navegador, en [thispersondoesnotexist.com](https://thispersondoesnotexist.com). Cada
recarga muestra una imagen nueva.

## Ejemplo práctico

Estás maquetando la ficha de usuario de tu aplicación de prueba, que se ejecuta en `http://localhost:3000`, y quieres
ver cómo queda una foto de perfil en el listado de usuarios.

1. Abre la web y recarga la página hasta obtener una imagen que te sirva para la maqueta.
2. Guarda la imagen **solo en tu entorno local**, en la carpeta de pruebas de tu aplicación. No la subas a un
   servidor público ni a un repositorio compartido.
3. Pon en la maqueta el nombre ficticio `Ana Ejemplo` y el correo `ana@example.com`, de los datos reservados del
   proyecto.
4. Antes de usar la imagen en cualquier otro contexto, busca la licencia. La web no indica ninguna.

## Requisitos y limitaciones

- No necesita cuenta. El sitio es gratuito de ver.
- La web no explica cómo genera las imágenes ni qué licencia tienen. Por eso no conviene usarlas fuera de pruebas
  internas.
- Según su propia página, el **dominio está a la venta**. Eso significa que el sitio puede cambiar de dueño, y que
  la información sobre quién lo mantiene es incierta.
- Una foto que parece de una persona real no demuestra que lo sea: tampoco demuestra que sea inventada sin
  comprobarlo.

## Errores frecuentes

- **La imagen cambia cada vez que recargas** → es lo normal. Guarda la que te sirva en tu entorno de pruebas.
- **Quieres la misma foto en otra sesión** → la web no permite volver a una imagen concreta. Guárdala a tiempo.
- **Ves un aviso de dominio en venta** → es un anuncio de la propia web. No afecta a cómo se ve la imagen, pero
  confirma que su mantenimiento no está garantizado.

## Alternativas

Para generar identidades completas, con nombre, dirección y teléfono, mira Fake Name Generator. Si lo que necesitas
es un avatar para una maqueta, un dibujo o un icono propio evita el riesgo de la foto de una persona.
