---
titulo: "Startpage"
descripcion: "Buscador centrado en la privacidad, con «Anonymous View» para abrir resultados sin que la web destino vea tu IP. Gratis y sin cuenta."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Startpage es un buscador que se vende como alternativa privada: no guarda tu identidad ligada a tus búsquedas.
De dónde saca los resultados lo explica la empresa en su web; no pudimos comprobarlo porque nos bloqueó antes.

Su función más útil en OSINT es **Anonymous View**: junto a cada resultado hay un icono de máscara que abre la
página a través de un proxy de Startpage. La web de destino ve la dirección de Startpage, no la tuya.

## Instalación

No se instala: entra en [startpage.com](https://www.startpage.com).

## Ejemplo práctico

1. Haz una búsqueda con operadores. Según la prensa especializada, `site:` y `filetype:` funcionan y se pueden
   apilar, por ejemplo `"informe" site:example.com filetype:pdf`. La página de búsqueda avanzada se retiró en
   2021.
2. Junto a un resultado, pulsa el icono de máscara para abrirlo con Anonymous View.
3. Navega: mientras no salgas, sigues dentro del modo anónimo.

No hay salida real: el servicio nos mostró una pantalla de bloqueo con captcha ante una consulta automática y no la
saltamos.

## Requisitos y limitaciones

- Anonymous View **no** te protege de lo que tú mismo envíes a una web (formularios, inicios de sesión).
- Los rastreadores y cookies de la página de destino pueden seguir activos aunque lo uses.
- Algunos operadores, como las comillas o `+`, pueden ignorarse, según opiniones de usuarios (no es una cifra
  oficial).
- Algunas páginas no cargan bien a través del proxy.

## Errores frecuentes

- **Aparece un captcha** → ocurre con tráfico sospechoso (VPN, muchas consultas); resuélvelo desde el navegador.
- **Una web se ve rota con Anonymous View** → ábrela sin proxy solo si no te importa que vea tu IP.
- **Resultados menos precisos que en otro buscador** → quita operadores y contrasta con otro buscador.

## Alternativas

[DuckDuckGo](/es/herramientas/duckduckgo/) es la opción más conocida de privacidad,
[Brave Search](/es/herramientas/brave-search/) usa índice propio y [Mojeek](/es/herramientas/mojeek/) también.
