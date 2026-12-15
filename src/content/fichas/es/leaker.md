---
titulo: "leaker"
descripcion: "Herramienta de código abierto que busca credenciales filtradas en fuentes públicas. Solo sobre cuentas propias o autorizadas; no publiques resultados."
actualizada: 2026-12-15
---

## Qué es y para qué sirve

leaker es una herramienta de línea de comandos que consulta fuentes online de filtraciones de credenciales para
buscar correos, nombres de usuario, dominios, palabras clave o números de teléfono. Agrega resultados de varias
fuentes, elimina duplicados y puede exportarlos en formato JSON. Su código es abierto y se distribuye bajo la
licencia MIT.

El uso legítimo es comprobar si tus propias cuentas, o las de una organización que administras y que te ha
autorizado, aparecen en una filtración conocida, para cambiar las contraseñas a tiempo. Los resultados contienen
datos personales de terceros: no los publiques, no los compartas y no los uses para acceder a cuentas ajenas.

## Instalación

Con Go, en Linux o Windows:

```bash
go install -v github.com/vflame6/leaker@latest
```

En macOS, con Homebrew:

```bash
brew install leaker
```

El repositorio oficial también ofrece binarios descargables y una imagen de Docker en
[github.com/vflame6/leaker](https://github.com/vflame6/leaker#installation).

## Ejemplo práctico

Primero, la lista de fuentes y el estado de sus claves de API. Este comando no busca datos de personas:

```bash
leaker sources
```

Para una búsqueda de prueba, usa un correo ficticio como `ana@example.com`. Muchas fuentes requieren una clave de
API de pago; sin claves, solo se consultan las fuentes gratuitas que admiten ese tipo de búsqueda. Limita el
número de resultados con `--max-results` para no recibir más datos de los necesarios.

## Requisitos y limitaciones

- Go 1.26 o superior para la instalación con `go install`, o Homebrew en macOS.
- Claves de API para la mayoría de fuentes, muchas de pago. Cada clave tiene sus propias condiciones de uso.
- Los resultados dependen de cada fuente, que pueden estar incompletas o desactualizadas.
- Usa la herramienta solo sobre cuentas propias o autorizadas por escrito. Buscar credenciales de personas sin
  permiso puede ser delito.

## Errores frecuentes

- **Ningún resultado.** Es lo normal si la cuenta no aparece en las fuentes consultadas; no demuestra que esté a
  salvo.
- **Límite de peticiones alcanzado.** Espera o reduce el número de fuentes. No desactives los límites de
  frecuencia: el propio proyecto lo advierte como peligroso.
- **Error de clave de API.** Comprueba la clave con `leaker sources` y revisa que no tenga espacios.

## Alternativas

Si solo quieres saber si tu propio correo aparece en filtraciones conocidas, Have I Been Pwned es un servicio más
sencillo y con menos configuración.
