---
titulo: "Default Router Passwords"
descripcion: "Credenciales de fábrica de routers, cámaras, switches y NAS, con la fuente de cada una. Útil para revisar tus equipos tras un reinicio de fábrica."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Default Router Passwords (routerpasswords.com) es un directorio de **credenciales por defecto** de equipos de red. Según
la propia web, reúne 1872 credenciales de 526 fabricantes, y las organiza por clase de equipo: routers y gateways,
módems, cámaras IP, impresoras, NAS, puntos de acceso, cortafuegos o tarjetas de gestión de servidores. Para cada
credencial indica el documento del que procede, algo que no todas las bases hacen.

Su uso legítimo es revisar **tus propios equipos**:

- Recuperar el acceso a un router que has restablecido de fábrica, buscando la credencial que trae de serie.
- Comprobar si tus cámaras, impresoras o NAS siguen con la contraseña del fabricante.
- Ayudar a un técnico a entender por qué un equipo no responde con la credencial que esperaba.

El riesgo es el mismo que en cualquier base de este tipo: si alguien usa estas credenciales en equipos ajenos, entra
donde no debe. La web lo advierte: las credenciales se publican para los administradores de sus propios equipos. Lo
que hagas con ellas es tu responsabilidad.

## Instalación

No se instala. Entra en la web. Puedes buscar por fabricante, por país para los accesos de proveedores de internet, o
por clase de equipo. No hace falta cuenta.

## Ejemplo práctico

Tu router de casa, de la red `ejemplo.test`, acaba de quedarse sin contraseña tras un corte de luz y un
restablecimiento de fábrica:

1. Mira la etiqueta del router: el fabricante y el modelo suelen estar ahí.
2. En la web, busca el fabricante. La lista muestra los modelos y el tipo de equipo.
3. Localiza tu modelo. La credencial de fábrica aparece junto a la fuente que la documenta.
4. Entra en la página de administración del router (suele ser una dirección local, como `192.168.1.1`) con esa
   credencial.
5. Cambia la contraseña de administración por una larga y única y, si el router lo permite, la clave del Wi-Fi.

Esta ficha no reproduce ninguna credencial: el ejemplo solo describe los pasos que sigues con tu equipo.

## Requisitos y limitaciones

- No necesita cuenta. Tiene publicidad y un formulario para aportar credenciales.
- No cubre todos los modelos ni todas las versiones de firmware. Si tu equipo no aparece, la etiqueta o el manual son
  más fiables.
- Las credenciales pueden estar desactualizadas: el fabricante puede haberlas cambiado en una versión posterior.

## Errores frecuentes

- **No encuentras tu modelo** → busca el número exacto en la etiqueta. Si tampoco aparece, consulta el manual del
  fabricante.
- **La credencial no funciona en tu equipo** → puede ser una versión de firmware distinta. Actualiza el firmware o
  restablece el equipo y prueba con la documentación oficial.
- **Usas la dirección de la red local y no abre nada** → esa dirección depende del equipo. Mira en su etiqueta o en la
  configuración de tu conexión la puerta de enlace.

## Alternativas

CIRT Default Password Database cubre también productos de software, no solo equipos. Default passwords list y Open Sez Me
son bases generales de fabricantes. Si una credencial te interesa, contrástala siempre con la documentación oficial
del fabricante.
