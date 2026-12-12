---
titulo: "Hunter"
descripcion: "Buscador de correos por dominio: muestra qué direcciones de una empresa son públicas. Plan gratuito limitado y API con clave. Riesgo alto."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Hunter es un servicio web para encontrar **direcciones de correo asociadas a una empresa**. Le das un dominio, como
`empresa.com`, y devuelve las direcciones que ha localizado en páginas públicas. También tiene un buscador de una
sola persona (nombre y dominio) y un verificador que comprueba si una dirección parece válida.

Su uso legítimo más claro es **defensivo**: saber qué correos de tu organización son visibles desde fuera. Quien
ve esa lista puede dirigir ataques de *phishing* contra ella, así que conviene que la revises tú antes.

Hunter está pensado para prospección comercial. Por eso sus funciones de búsqueda de personas concretas son las que
más riesgo tienen: se pueden usar para contactar o localizar a alguien que no lo espera.

## Instalación

Se usa desde el navegador, en [hunter.io](https://hunter.io/). Para entrar necesitas una cuenta. Hay además una
extensión para Chrome, que la propia web ofrece, y una API para programas.

Para la API, la clave se envía en la cabecera `X-API-KEY`. Así se ve la petición, con una clave de ejemplo:

```bash
curl -s "https://api.hunter.io/v2/domain-search?domain=ejemplo.test" \
  -H "X-API-KEY: TU_CLAVE"
```

## Ejemplo práctico

Caso: quieres saber qué correos de tu organización son visibles. Usamos `ejemplo.test`, un dominio reservado.

1. Entra con tu cuenta y abre **Domain Search**.
2. Escribe el dominio de tu organización (en el ejemplo, `ejemplo.test`).
3. Revisa la lista. Anota qué direcciones aparecen y si son de buzones genéricos (`info@`, `soporte@`) o de personas.
4. Si aparecen más direcciones de las necesarias, decide si conviene ocultarlas en la web de la empresa o avisar a
   quien gestiona el dominio.

Una prueba sin clave devuelve este error, que es la salida real de nuestra comprobación:

```json
{
  "errors": [
    {
      "id": "authentication_failed",
      "code": 401,
      "details": "The request contained no API key. Send your key in the X-API-Key header, the api_key parameter, or an Authorization: Bearer header."
    }
  ]
}
```

No hemos creado cuenta ni usado una clave real, así que no mostramos resultados de búsqueda.

## Requisitos y limitaciones

- **Cuenta** para usar la web y **clave de API** para programas. Según su documentación, las claves de cuentas
  gratuitas que no se usan durante mucho tiempo se eliminan.
- **Plan gratuito** con límites. Por ejemplo, en Domain Search no puedes pedir más de 10 resultados con `limit` y `offset` juntos.
- La API tiene límites de peticiones por segundo y por minuto, y de uso mensual. Si se superan, devuelve error 403 o 429.
- Los correos que aparecen son los que Hunter ha encontrado en la web. No garantiza que sean todos ni que sigan vigentes.
- **Riesgo alto.** Las direcciones son datos de personas. No busques personas concretas que no sean de tu
  organización, ni las guardes o uses para contactarlas sin una razón legítima. Trata la información conforme a la normativa de protección de datos.

## Errores frecuentes

- **Error 401 `authentication_failed`** → falta la clave. Envíala en la cabecera `X-API-KEY`, como en el ejemplo.
- **Error 403 o 429** → has superado el límite de peticiones o de uso de tu plan. Espera o revisa tu plan.
- **Pocos resultados** → el dominio puede tener pocas direcciones públicas. Eso es buena señal para tu organización.
- **Una dirección aparece mal escrita o ya no existe** → los datos son de páginas públicas y pueden estar desactualizados.

## Alternativas

Para encontrar correos **de una empresa** por dominio, Skymem hace algo parecido, pero cobra por dirección. Hunter
tiene plan gratuito y API. Para comprobar en qué servicios aparece una dirección concreta,
mira también Holehe.
