---
titulo: "Holehe"
descripcion: "Herramienta de terminal que comprueba en más de 120 webs si un correo tiene cuenta. Úsala para saber dónde está registrado tu propio correo."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Holehe es una herramienta de terminal, escrita en Python, que comprueba si un correo está registrado en más de cien webs (redes sociales, tiendas, servicios de música…). Para averiguarlo usa las pantallas de «he olvidado mi contraseña» o de registro: según cómo responde cada web, deduce si ya existe una cuenta con ese correo.

Según su README, algunas webs devuelven además un correo o un teléfono de recuperación, parcialmente tapados (`ex****e@gmail.com`).

El uso útil para ti es **defensivo**: pasa tus propias direcciones y haz la lista de dónde estás dado de alta. Esa lista te sirve para cerrar cuentas olvidadas, cambiar contraseñas repetidas y reducir lo que un atacante podría aprovechar. Si algo sale que no reconoces, es una señal de que alguien creó una cuenta con tu correo.

## Instalación

Se instala con `pip` (comando arriba, de su README). También hay una vía con Docker: clonas el repositorio y construyes la imagen. Necesita Python 3.

Después se ejecuta con el correo como argumento:

```bash
holehe tu_correo@example.com
```

## Ejemplo práctico

Caso: saber dónde está registrado tu correo. Probado con la versión 1.61 en Linux (Python 3.14, entorno virtual). Con una dirección de ejemplo, mostrando solo los sitios donde existe cuenta:

```bash
holehe --only-used --no-color --no-clear osintbook_demo@example.com
```

Resultado de la prueba (resumido):

```text
********************************
   osintbook_demo@example.com
********************************

[+] Email used, [-] Email not used, [x] Rate limit
121 websites checked in 5.94 seconds
```

No salió ninguna línea `[+]`: esa dirección de ejemplo no tiene cuenta en ninguna de las 121 webs. Con tu correo real verás debajo una línea `[+]` por cada sitio donde sí hay cuenta: esa es tu lista de cuentas que revisar o cerrar. Puede aparecer el aviso `Some characters could not be decoded`; no impide el resultado.

Otras opciones útiles: `-NP` evita las pruebas de recuperación de contraseña, `-C` guarda un CSV y `-T` cambia el tiempo máximo de espera.

## Requisitos y limitaciones

- Necesita Python 3 y acceso a internet; no hace falta cuenta ni clave.
- El proyecto está **sin mantener**: el último cambio en el repositorio es de septiembre de 2024. Algunas webs cambian sus formularios y su módulo puede dar falsos negativos.
- Un resultado negativo no demuestra que no tengas cuenta; uno positivo puede ser erróneo si la web cambió su respuesta.
- Si lanzas muchas consultas seguidas, las webs te limitan (`[x] Rate limit`).
- Úsala solo sobre tus direcciones. Consultar correos de otras personas es una forma de rastrearlas.
- Hace peticiones reales de registro o recuperación a cada web. El autor afirma que no avisa al titular del correo, pero no lo des por seguro.

## Errores frecuentes

- **`error: externally-managed-environment` al instalar** → las distribuciones Linux recientes no dejan instalar paquetes de Python en el sistema. Usa un entorno virtual (`python3 -m venv`) o `pipx install holehe`.
- **Muchos `[x] Rate limit`** → has hecho demasiadas consultas desde la misma IP. Espera un rato; el README sugiere cambiar de IP.
- **Aparece un sitio con cuenta que no recuerdas** → comprueba con la función de recuperación de ese servicio y, si no es tuya, cambia la contraseña de ese correo y activa la verificación en dos pasos.
- **Salida con mucho ruido en pantalla** → añade `--no-color --no-clear` para que quede en texto limpio.

## Alternativas

Epieos hace una comprobación parecida desde el navegador, con parte de pago. GHunt va más a fondo con una sola cuenta de Google. Para saber si tu correo ha salido en una filtración conocida, Have I Been Pwned responde a otra pregunta distinta y se complementa bien con Holehe.
