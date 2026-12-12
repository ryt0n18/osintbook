---
titulo: "Lookup-ID"
descripcion: "Obtiene el ID numérico de un perfil, página o grupo de Facebook a partir de su enlace. Útil para tus propias páginas y para configurar integraciones."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Lookup-ID es una web que lee un enlace de Facebook y devuelve el ID numérico del perfil, la página o el grupo. Ese
número lo usan los plugins y las aplicaciones de Facebook para identificar una cuenta, incluso si el enlace cambia.

Sirve para:

- Obtener el ID de tu propia página o grupo para configurar un plugin o una integración.
- Comprobar que dos enlaces apuntan a la misma cuenta. Un nombre de usuario puede cambiar; el ID, no.

## Instalación

No hay nada que instalar. Entra en lookup-id.com y pega el enlace del perfil o de la página.

## Ejemplo práctico

Gestionas la página de tu asociación, que usamos aquí como ejemplo ficticio, `facebook.com/osintbook.demo`, y necesitas
su ID para una integración:

1. Copia el enlace de la página tal como aparece en la barra del navegador.
2. Pégalo en el campo de la web y lanza la consulta.
3. Copia el número que devuelve y guárdalo junto con la URL en la documentación del proyecto.
4. Si el enlace no corresponde a ninguna cuenta, la web no devolverá ningún ID. Revisa que lo has escrito bien.

Aquí no se muestra una salida real: el enlace es ficticio.

## Requisitos y limitaciones

- Funciona con enlaces públicos. Con un perfil privado no obtendrás el ID.
- El ID lo asigna Facebook. Si Facebook cambia su formato, la web puede dejar de funcionar.
- Trabaja con el enlace, no con el nombre: la propia web no menciona búsquedas por nombre.
- El ID no da acceso a la cuenta ni a datos privados.

## Errores frecuentes

- **No devuelve ningún ID** → el enlace está mal escrito o la cuenta no es pública.
- **El ID no es el que esperabas** → comprueba que el enlace es el del perfil o la página, y no el de una publicación o un evento.
- **Una página te pide tu contraseña de Facebook para dar un ID** → no la introduzcas. Esta consulta no la necesita.

## Alternativas

Para comprobar quién está detrás de una página, lo más fiable es revisar su sección de información dentro de Facebook, que
muestra los datos que el propio titular ha publicado.
