---
titulo: "CIRT Default Password Database"
descripcion: "Credenciales de fábrica por fabricante y producto, para cambiar las contraseñas por defecto de tus equipos. Nunca para entrar en ajenos."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

CIRT.net es un sitio de la comunidad de seguridad que mantiene una **base de contraseñas por defecto**: las
credenciales que muchos equipos y programas traen de fábrica (usuario y contraseña de administración). Según la
propia web, la base recoge 531 fabricantes y 2109 contraseñas. Buscas por fabricante o por término y ves el
producto, el usuario y la contraseña asociados.

Su uso legítimo es comprobar **tus propios equipos**:

- Tras instalar o restablecer un router, una cámara o un programa, saber si todavía usa la credencial de fábrica.
- Hacer una revisión interna de qué dispositivos de tu organización conservan credenciales por defecto.
- Entender qué credenciales conviene cambiar antes de conectar un equipo a la red.

El riesgo es claro: quien conoce la credencial de fábrica de un equipo ajeno puede intentar entrar en él. Por eso,
la ficha se centra en tus equipos. Entrar en equipos de otras personas o empresas sin permiso no es un uso legítimo.

## Instalación

No se instala nada. Entra en la web, rechaza las cookies no necesarias y usa el buscador o la lista de
fabricantes. No hace falta cuenta.

## Ejemplo práctico

Tienes un switch en la oficina de ejemplo `ejemplo.test` que acabas de restablecer de fábrica. Quieres dejarlo
protegido antes de conectarlo:

1. Lee en la etiqueta del equipo el fabricante y el modelo.
2. Busca el fabricante en la base y localiza el producto que coincida.
3. Si la credencial de fábrica que aparece funciona en tu switch, entra en su administración y cámbiala de inmediato
   por una contraseña larga y única.
4. Anota en tu inventario que el equipo ya no usa la credencial por defecto.

Esta ficha no reproduce ninguna credencial concreta: los pasos son los que seguirías tú con tu propio equipo.

## Requisitos y limitaciones

- No necesita cuenta. La web muestra publicidad.
- La base puede no tener tu modelo o tener credenciales que el fabricante ya cambió. Lo que aparece es una pista,
  no una garantía.
- Conocer una credencial no da permiso para usarla. Úsala solo sobre equipos que administras.

## Errores frecuentes

- **Tu fabricante o modelo no aparece** → mira la documentación del equipo o la pegatina de la parte trasera.
- **La credencial no funciona** → el firmware pudo cambiar o el equipo ya fue configurado. Restablécelo siguiendo
  el manual del fabricante, sin olvidar el paso de cambiar la contraseña.
- **Confundes la contraseña del Wi-Fi con la de administración** → son distintas. La del Wi-Fi permite conectarse a la
  red; la de administración permite cambiar la configuración del equipo.

## Alternativas

Routerpasswords se centra en routers y muestra de qué documento sale cada credencial. Default passwords list y Open
Sez Me son otras bases generales. Compara siempre varias fuentes y desconfía de un dato que no sabes de dónde sale.
