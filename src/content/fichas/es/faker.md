---
titulo: "Faker"
descripcion: "Biblioteca de Python que genera datos falsos (nombres, direcciones, correos de ejemplo, textos). Útil para preparar ejemplos, pruebas y datos ficticios."
actualizada: 2026-12-15
---

## Qué es y para qué sirve

Faker es una biblioteca de código abierto para Python que genera datos aleatorios y falsos: nombres,
direcciones, fechas, textos y correos de ejemplo. Se usa para rellenar bases de datos de prueba, crear
documentos de muestra o anonimizar datos cuando hace falta un sustituto verosímil.

En una investigación o en material formativo sirve para crear personas ficticias con las que construir un caso
práctico. Los datos que produce no pertenecen a nadie, pero el formato sí es realista: por eso conviene
etiquetarlos siempre como ficticios.

## Instalación

Faker se instala con pip y necesita Python 3.10 o superior:

```bash
pip install Faker
```

La documentación oficial, con todas las funciones y los idiomas disponibles, está en
[faker.readthedocs.io](https://faker.readthedocs.io/en/master/).

## Ejemplo práctico

Un script corto que genera una persona ficticia y un correo de un dominio reservado:

```python
from faker import Faker

fake = Faker("es_ES")
print(fake.name())
print(fake.address())
print(fake.safe_email())
```

Cada ejecución produce valores distintos. La función `safe_email()` usa dominios reservados como
`example.com`, así que el resultado nunca apunta a una dirección real.

## Requisitos y limitaciones

- Python 3.10 o superior y pip.
- Los datos son aleatorios. Por azar, un nombre o una dirección generados pueden coincidir con los de una
  persona real. No los uses como si fueran reales.
- No garantiza que un número de documento o una cuenta bancaria generados sean válidos ante ningún organismo.
- Los idiomas y los formatos locales dependen de la lista que publica el proyecto.

## Errores frecuentes

- **`ModuleNotFoundError: No module named 'faker'`.** La biblioteca está instalada en otro entorno de Python.
  Usa el mismo intérprete con el que instalaste el paquete.
- **Un idioma no aparece.** Consulta la lista de locales en la documentación oficial y usa el código exacto.
- **Quieres datos siempre iguales.** Fija una semilla con `Faker.seed(...)` para repetir la misma salida.

## Alternativas

Si solo necesitas un nombre ficticio puntual, un generador web de nombres sirve sin instalar nada. Para
generar muchos registros dentro de un programa, Faker es la opción habitual.
