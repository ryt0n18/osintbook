---
titulo: "InSpy"
descripcion: "Línea de comandos que lista empleados de una empresa desde LinkedIn. Obsoleta y escrita para Python 2. Úsala solo para auditar tu organización."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

InSpy recorre los perfiles públicos de LinkedIn de una empresa y genera una lista de empleados con sus cargos y
departamentos. Opcionalmente, con una clave de la API de Hunter.io, propone direcciones de correo a partir de un
formato que tú indicas.

En una investigación legítima sirve para algo muy concreto: **ver qué información sobre tu propia organización es
pública**. Un equipo de seguridad lo usa para revisar cuánta plantilla y qué cargos quedan expuestos antes de que lo
haga alguien con malas intenciones, y así decidir qué datos recortar y cómo formar al personal.

Su riesgo es alto. La lista de empleados sirve de base para suplantaciones y ataques de ingeniería social (un correo
de phishing dirigido a alguien con un cargo concreto). Úsala solo sobre organizaciones que tengas autorización para
auditar.

## Instalación

El repositorio original es [github.com/jobroche/InSpy](https://github.com/jobroche/InSpy). Su README indica:

```bash
pip install -r requirements.txt
```

**Ojo: este comando no funciona en Python 3.** El código está escrito para Python 2 y, al ejecutarlo con Python 3.14
Python no llega a arrancarlo: detecta un error de sintaxis en la instrucción `print` (`Missing parentheses in call to 'print'`). El `requirements.txt` además fija
`BeautifulSoup==3.2.1`, una versión que no se instala en Python 3. Si necesitas usarlo, hace falta un entorno de
Python 2, que hoy ya no tiene soporte.

Para la clave de la API, el README pide registrarse en Hunter.io y pegarla en la variable correspondiente de
`InSpy.py`.

## Ejemplo práctico

Quieres saber qué cargos de tu empresa aparecen en LinkedIn. Para este ejemplo usaremos la empresa ficticia
`Empresa de Ejemplo` con el dominio `ejemplo.test`.

1. Prepara un entorno de Python 2 aislado para no tocar el sistema.
2. Ejecuta la ayuda del programa para ver las opciones: `python2 InSpy.py --help`.
3. Lanza la búsqueda por nombre de empresa y dominio, con el formato de correo que usa tu organización (por ejemplo,
   `nombre.apellido@ejemplo.test`).
4. Guarda el resultado en CSV o JSON, en tu carpeta de trabajo.
5. Revisa qué cargos y departamentos aparecen. Recorta lo que no debería ser público y ajusta la política de
   LinkedIn de la plantilla.

Este ejemplo describe los pasos; no incluye una salida.

## Requisitos y limitaciones

- Python 2 para ejecutarlo, porque el código no funciona en Python 3.
- La clave de la API de Hunter.io (registro necesario) para la parte de correos.
- El repositorio indica que está **obsoleto** y ya no se mantiene.
- La búsqueda depende de lo que LinkedIn muestra públicamente en cada momento. Los resultados pueden estar
  desactualizados o incompletos.
- Recoger perfiles de personas tiene implicaciones legales y de privacidad según el país y el uso. Úsala solo sobre
  tu propia organización o con autorización escrita.

## Errores frecuentes

- **`SyntaxError: Missing parentheses in call to 'print'`** → el código es de Python 2. Con Python 3 no arranca.
- **`BeautifulSoup==3.2.1` no se instala** → esa versión no existe para Python 3. Es la misma causa de fondo.
- **No aparece ningún empleado** → comprueba el nombre exacto de la empresa en LinkedIn, o el dominio, y prueba con el
  nombre tal como aparece en la página de la empresa.
- **Los correos no salen** → sin clave de Hunter.io, la parte de correos no funciona.

## Alternativas

Para comprobar qué datos de tu organización aparecen en filtraciones, mira Have I Been Pwned, que cubre correos. Si
lo que te interesa es la huella de un nombre de usuario en varias redes, WhatsMyName puede ser más útil que una
lista de empleados.
