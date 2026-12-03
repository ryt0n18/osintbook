---
titulo: Wayback Machine
descripcion: "Consulta cómo era una web en el pasado y guarda copias de páginas como prueba. El archivo de internet gratuito del Internet Archive."
actualizada: 2026-12-03
---

## Qué es y para qué sirve

La Wayback Machine es el archivo web del **Internet Archive**, una organización sin ánimo de lucro de
Estados Unidos. Sus robots recorren internet desde 1996 y guardan copias (llamadas **capturas**) de cientos
de miles de millones de páginas. Tú escribes una dirección y ves cómo era esa web en cada fecha capturada.

En OSINT se usa sobre todo para tres cosas:

- **Recuperar contenido borrado**: una página que ya no existe, un texto que se cambió o una web caída.
- **Ver la evolución de un sitio**: qué decía una empresa hace años, cuándo apareció o desapareció un dato.
- **Guardar pruebas**: con *Save Page Now* creas una copia fechada de una página que cualquiera puede
  consultar después con un enlace fijo.

## Instalación

No hay que instalar nada: funciona desde el navegador en [web.archive.org](https://web.archive.org). Si vas
a usarla a menudo, el Internet Archive tiene extensiones oficiales para
[Chrome](https://chrome.google.com/webstore/detail/wayback-machine/fpnmgdkabkmnadcjpehmlllkndpkmiak),
[Firefox](https://addons.mozilla.org/en-US/firefox/addon/wayback-machine_new/) y
[Edge](https://microsoftedge.microsoft.com/addons/detail/wayback-machine/kjmickeoogghaimmomagaghnogelpcpn),
y apps para [Android](https://play.google.com/store/apps/details?id=com.internetarchive.waybackmachine) e
[iOS](https://apps.apple.com/us/app/wayback-machine/id1201888313). Todas las publica el propio Internet
Archive (lo comprobamos en cada tienda). La extensión guarda la página que estás viendo con un clic y te avisa
si una página da error pero hay copia archivada.

## Ejemplo práctico

Usamos `example.com`, un dominio reservado para ejemplos que el archivo lleva capturando desde 2002.

1. **Calendario de capturas**: abre `https://web.archive.org/web/*/example.com`. Cada punto del calendario es
   un día con capturas. El color indica qué respondió el servidor: azul, bien; verde, redirección; naranja,
   error del cliente (404…); rojo, error del servidor.
2. **Ir a una fecha concreta**: `https://web.archive.org/web/2010/https://example.com/` te lleva a la captura
   más cercana a 2010.
3. **Listar todas las páginas archivadas de un dominio**: `https://web.archive.org/web/*/example.com/*`.
4. **Comparar dos capturas**: en la página de una captura, la opción *Changes* resalta lo que cambió entre
   dos fechas.

Para automatizarlo, la API CDX devuelve las capturas en texto:

```bash
curl "https://web.archive.org/cdx/search/cdx?url=example.com&from=2002&to=2003&limit=3"
```

```text
com,example)/ 20020120142510 http://example.com:80/ text/html 200 HT2DYGA5UKZCPBSFVCV3JOBXGW2G5UUA 1792
com,example)/ 20020328012821 http://www.example.com:80/ text/html 200 UY3I2DT2AMWAY6DECFCFYMT5ZOTFHUCH 481
```

Cada línea es una captura: fecha y hora (`20020120142510`), URL original, tipo, código HTTP y una huella del
contenido. Si dos capturas tienen la misma huella, la página no cambió.

## Requisitos y limitaciones

- Gratis y sin cuenta para consultar y para *Save Page Now*. Con una cuenta gratuita puedes guardar más
  cosas, como tus propias colecciones.
- **No está todo**: faltan páginas que nadie enlazaba, las que piden contraseña, las bloqueadas por
  `robots.txt` y las que su dueño pidió excluir.
- Las páginas muy dinámicas (redes sociales, webs que cargan todo con JavaScript) a menudo se ven rotas o
  vacías.
- *Save Page Now* guarda **una sola página**, con sus imágenes y estilos, pero no las páginas enlazadas ni el
  sitio completo.
- Una captura nueva puede tardar entre 3 y 10 horas en aparecer en las búsquedas.

## Errores frecuentes

- **«This URL has been excluded from the Wayback Machine»** → el dueño pidió que no se mostrara. Prueba en
  otros archivos web.
- **La captura carga sin estilos o sin imágenes** → esos recursos no se archivaron. Prueba una captura de una
  fecha cercana.
- **Guardas una página y no la encuentras** → espera unas horas. Mientras, usa el enlace que te dio *Save Page
  Now*.
- **El calendario está vacío pero sabes que la web existía** → prueba con y sin `www`, con `http` y `https`,
  o busca una subpágina concreta.

## Uso legal y responsable

Consultar capturas públicas es legal y es una práctica habitual en periodismo e investigación. Lo que
encuentres sigue teniendo **derechos de autor y datos personales**: cita la captura con su fecha y su enlace,
y no republiques datos de particulares solo porque estén archivados. Si una página tuya aparece y quieres que
se retire, el Internet Archive atiende solicitudes en `info@archive.org`. Más en nuestra
[guía de ética](/es/etica/).

## Alternativas

La Wayback Machine es el archivo más grande y el primero que debes mirar. Si una página no está, prueba en
otros archivos web que guardan copias a petición de los usuarios: suelen tener publicaciones de redes
sociales que los robots no capturan. Para sacar en masa las URL archivadas de un dominio hay herramientas de
terminal que usan la API CDX por ti.
