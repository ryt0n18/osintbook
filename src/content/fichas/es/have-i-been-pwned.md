---
titulo: "Have I Been Pwned"
descripcion: "Comprueba si tu correo o una contraseña aparecen en filtraciones de datos conocidas y recibe avisos de las nuevas. Gratis y sin registro."
actualizada: 2026-12-05
---

## Qué es y para qué sirve

Have I Been Pwned (HIBP) es una web que reúne las **filtraciones de datos** (brechas) conocidas: bases de datos
robadas a servicios online que acabaron publicadas. Escribes tu correo y te dice en qué filtraciones aparece,
cuándo ocurrió cada una y qué datos se expusieron: contraseñas, nombres, teléfonos, direcciones…

Sirve para:

- **Saber si tus cuentas están expuestas** y qué contraseñas tienes que cambiar.
- **Comprobar una contraseña** antes de usarla: si ya aparece en filtraciones, los atacantes la tienen en sus
  listas.
- **Vigilar el dominio de tu empresa u organización** y recibir un aviso cuando aparezcan correos suyos en una
  brecha nueva.

La creó el investigador de seguridad Troy Hunt en 2013 y hoy recoge más de 1.000 brechas con casi 18.000
millones de cuentas. La web no muestra nunca las contraseñas filtradas de nadie, solo en qué brechas aparece
un correo.

## Instalación

No hay que instalar nada: todo funciona desde el navegador.

- **Buscar un correo**: escríbelo en la portada y pulsa el botón de búsqueda. No hace falta cuenta.
- **Comprobar una contraseña**: en la sección *Passwords*.
- **Recibir avisos**: en *Notify me* dejas tu correo, confirmas el enlace que te llega y te escribirán si
  aparece en una brecha nueva.
- **Buscar por dominio**: en *Domain search*. Antes tienes que demostrar que el dominio es tuyo, por ejemplo con
  un registro DNS o un correo a una dirección del dominio.

Para automatizar consultas hay una API (una forma de pedir datos desde un programa). Consultar contraseñas y
la lista de brechas es gratis y sin clave. Buscar correos por la API necesita una suscripción de pago.

## Ejemplo práctico

Queremos saber si la contraseña `password` es segura sin enviarla a ningún sitio. La API de contraseñas usa
**k-anonimato**: solo mandas los 5 primeros caracteres del *hash* SHA-1 de la contraseña (una huella que no se
puede revertir) y recibes todas las huellas que empiezan igual. La comparación final la haces tú en tu equipo.

```bash
printf 'password' | sha1sum
# 5baa61e4c9b93f3f0682250b6cf8331b7ee68fd8
curl -s https://api.pwnedpasswords.com/range/5BAA6 | grep -i 1E4C9B93F3F0682250B6CF8331B7EE68FD8
```

```text
1E4C9B93F3F0682250B6CF8331B7EE68FD8:52373976
```

- El número del final dice cuántas veces aparece esa contraseña en filtraciones: más de 52 millones. Nunca la
  uses.
- Si `grep` no devuelve nada, la contraseña no está en la base de datos. Eso no la hace segura si es corta o
  fácil de adivinar.
- La lista de brechas también es pública: `curl -s https://haveibeenpwned.com/api/v3/breach/Adobe` devuelve la
  fecha (2013), el número de cuentas (más de 152 millones) y los tipos de datos expuestos.

## Requisitos y limitaciones

- Solo conoce las brechas que se han hecho públicas y que el proyecto ha cargado. **No aparecer no significa que
  tus datos estén a salvo.**
- No dice qué contraseña concreta se filtró de tu cuenta, solo en qué brecha y qué tipo de datos.
- Algunas brechas son **sensibles** (webs de citas o para adultos). No salen en la búsqueda pública: solo las ve
  el dueño del correo después de verificarlo con *Notify me*.
- Las consultas de correos por API son de pago y tienen un límite de peticiones por minuto según el plan.
- La web está en inglés.

## Errores frecuentes

- **«Oh no — pwned!» y no sabes qué hacer** → cambia la contraseña de ese servicio y de cualquier otro donde la
  repitieras, y activa la verificación en dos pasos. Una brecha antigua no implica que alguien haya entrado.
- **La API responde `401 Unauthorized` al buscar un correo** → esa consulta necesita una clave de pago. Las de
  contraseñas (`api.pwnedpasswords.com`) y la lista de brechas no.
- **Con clave de pago, la API responde `403 Forbidden`** → en las consultas con clave es obligatoria la
  cabecera `User-Agent`. Añádela con `curl -A "mi-script"`.
- **No te llega el correo de confirmación de *Notify me*** → mira en la carpeta de spam. Sin confirmar no
  recibirás avisos.

## Alternativas

HIBP es la referencia gratuita para comprobar tus propios correos y contraseñas, y la más fiable porque no
enseña datos filtrados. Si usas un gestor de contraseñas o el navegador de Google o Apple, muchos ya avisan
solos de las contraseñas filtradas usando la misma técnica. Para vigilar muchos dominios o integrarlo en
herramientas de seguridad de una empresa, hay servicios de pago de inteligencia de amenazas con más fuentes.
