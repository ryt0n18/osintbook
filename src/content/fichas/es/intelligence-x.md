---
titulo: "Intelligence X"
descripcion: "Buscador de datos filtrados y de la dark web para comprobar si tu correo o tu dominio aparece en fugas. Uso defensivo, cuentas y límites."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Intelligence X es un buscador y archivo de datos. Según sus propias secciones, indexa filtraciones, bases de datos
de credenciales robadas, textos publicados en sitios de pegado, documentos y contenido de redes de Tor (la dark web).
Busca por **selectores**: un correo, un dominio, una IP, una URL, un teléfono o una dirección de criptomonedas, entre
otros.

En una investigación legítima sirve sobre todo para **defenderse**:

- Comprobar si tu correo o tus credenciales aparecen en una filtración, para cambiar contraseñas a tiempo.
- Revisar la exposición de tu dominio o del de tu organización, si tienes autorización para hacerlo.
- Seguir pistas en la dark web con un enfoque defensivo, como el de un equipo de seguridad.

El riesgo es claro: contiene datos personales de terceros y credenciales. Busca solo lo tuyo o lo de tu organización.
Nunca uses datos de otras personas para entrar en sus cuentas.

## Instalación

El uso normal es desde la web, `intelx.io`. Hace falta una cuenta gratuita. Según la propia web, el plan gratuito
permite unas 50 consultas al día; el de pago, más.

Para automatizar consultas hay un SDK oficial en Python, que se instala con `pip`:

```bash
pip install intelx
```

El SDK necesita una clave de API de tu cuenta. Su documentación indica que ya no se usan claves públicas, así que
cada persona usa la suya.

También puedes lanzar una búsqueda directa desde el navegador con esta forma de enlace, la que describe la
documentación del SDK:

```
https://intelx.io/?s=ana@example.com
```

## Ejemplo práctico

Quieres revisar si tu correo, `ana@example.com`, aparece en alguna filtración. Pasos:

1. Crea tu cuenta gratuita con tu propio correo.
2. Escribe tu correo en el buscador. Es un selector admitido.
3. Si aparecen resultados, mira la fecha de la filtración y el tipo de dato expuesto (contraseña, nombre, teléfono…).
   No copies ni compartas el contenido.
4. Cambia la contraseña de esas cuentas, activa la verificación en dos pasos y no reutilices esa contraseña en otros
   servicios.
5. Para tu dominio o el de tu organización, usa el selector de dominio con comodín, como `*.ejemplo.test`, y revisa
   qué correos aparecen.

Aquí no se muestra una salida: el caso es ficticio.

## Requisitos y limitaciones

- Necesita cuenta. La API y el SDK requieren una clave.
- El plan gratuito tiene un límite diario. Al alcanzarlo, la web avisa y deja de devolver resultados hasta el día
  siguiente.
- Según su documentación, no admite operadores booleanos. Solo acepta los tipos de selector que lista, y rechaza el resto.
- Algunos buckets están marcados como PRO en su web, es decir, solo accesibles con un plan de pago.
- Indexa lo que tiene en su caché. Que un dato no aparezca no garantiza que nunca se haya filtrado.
- Sus datos están sujetos a sus propias políticas; ofrece un formulario de retirada de contenido.

## Errores frecuentes

- **Aviso de que la cuenta no tiene una licencia válida** → revisa el plan asociado a tu cuenta en la propia web.
- **Límite diario alcanzado** → espera al día siguiente o revisa tu plan.
- **Una consulta rechazada** → el texto que escribiste no es un selector admitido. Usa el tipo correcto: correo,
  dominio, IP, teléfono…

## Alternativas

Si solo quieres comprobar tu correo en filtraciones conocidas, Have I Been Pwned es la opción más sencilla y gratuita.
Intelligence X cubre más tipos de datos y de fuentes, pero exige cuenta y tiene límites diarios.
