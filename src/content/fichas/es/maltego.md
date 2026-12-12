---
titulo: "Maltego"
descripcion: "Programa de escritorio que convierte búsquedas OSINT en gráficos de relaciones entre dominios, personas y empresas. Tiene un plan gratuito limitado."
actualizada: 2026-12-05
---

## Qué es y para qué sirve

Maltego es un programa de escritorio que **dibuja un gráfico con las relaciones entre datos**. Partes de una entidad (un dominio, un correo, una persona, una empresa) y lanzas transformaciones: pequeñas consultas automáticas que buscan datos relacionados y los añaden al gráfico como nuevos nodos.

Usos en una investigación:

- Ver de un vistazo qué infraestructura pública cuelga de un dominio.
- Unir en un mismo mapa datos que vienen de fuentes distintas y detectar puntos en común.
- Presentar los hallazgos de forma visual en un informe.

Es un **producto comercial y de código cerrado**. Su cliente se llama ahora Maltego Graph (Desktop) y los conectores con fuentes de datos se instalan desde el Maltego Data Hub. Para usarlo necesitas una cuenta gratuita (Maltego ID), incluso en el plan sin coste.

## Instalación

Descarga el instalador desde la [página oficial de descargas](https://www.maltego.com/downloads/). Hay versiones para Windows (`.exe`, con o sin Java incluido), macOS (`.dmg`) y Linux (`.deb`, `.rpm` o `.zip`). En Linux, la documentación indica instalar el paquete descargado con `apt` en Debian y Ubuntu o con `dnf` en Fedora, pasando la ruta del archivo.

Maltego funciona sobre **Java**. Los instaladores de Windows pueden traerlo incluido; en Linux y macOS tienes que tener una versión compatible (8, 11, 17 o 21, según las preguntas frecuentes oficiales). Pide un mínimo de 8 GB de RAM y se recomiendan 16 GB.

La primera vez que lo abres te pide iniciar sesión con tu Maltego ID y elegir plan. El plan gratuito, Basic (antes Community Edition), da **200 créditos** para transformaciones de pago. Si te registras con un correo de una organización o un organismo público, puedes optar a Basic+, con 1000 créditos. Los planes de pago cuestan varios miles de euros al año.

Para comprobar que funciona, crea un gráfico nuevo con el botón «+» y arrastra cualquier entidad de la paleta: si aparece el menú de transformaciones al hacer clic derecho, todo está bien.

## Ejemplo práctico

Queremos ver qué datos públicos relaciona Maltego con el dominio `example.com`, partiendo de cero.

```text
1. Pulsa «+» para crear un gráfico nuevo.
2. En la paleta de entidades, busca «Domain» y arrástrala al gráfico.
3. Cambia el valor de la entidad a example.com.
4. Clic derecho sobre la entidad: se abre la lista de transformaciones
   disponibles para un dominio.
5. Elige una transformación y espera a que termine.
```

Resultado resumido (lo que ves en pantalla, no una salida de texto):

```text
[Domain] example.com
   ├── nodo nuevo 1 (devuelto por la transformación)
   ├── nodo nuevo 2
   └── …
Panel de salida: la transformación terminó y devolvió N entidades
```

Cómo leerlo:

- **Cada flecha indica de dónde sale un dato**: qué transformación lo encontró a partir de qué entidad. Al seleccionar un nodo, el panel lateral muestra sus propiedades.
- En el plan gratuito cada transformación devuelve como mucho 24 resultados, así que una lista corta no significa que no haya más.
- La lista de transformaciones depende del tipo de entidad y de los conectores que hayas instalado desde el Data Hub.
- Puedes repetir el clic derecho sobre los nodos nuevos para ampliar el gráfico paso a paso.

## Requisitos y limitaciones

- Windows, macOS o Linux con Java compatible y al menos 8 GB de RAM.
- Necesita una cuenta (Maltego ID) incluso para el plan gratuito.
- **El plan gratuito limita mucho**: 200 créditos, 24 resultados por transformación y 10 000 entidades por gráfico.
- Muchas fuentes de datos del Data Hub son de terceros y piden su propia suscripción o clave de API.
- Los datos que muestra dependen de esas fuentes: puede haber resultados viejos o relaciones que no son reales. Contrasta antes de sacar conclusiones.
- No es software libre, así que no puedes revisar qué hace internamente con tus consultas.

## Errores frecuentes

- El programa va lento o se cierra con gráficos grandes → Asigna más memoria con la utilidad «Maltego Memory Config» (en Linux, `maltego_memory_config`).
- No arranca en Linux o macOS → Falta una versión de Java compatible o el sistema usa otra. Revisa la configuración de Java con esa misma utilidad.
- Te pide una clave de API después de activar el plan → La documentación oficial tiene un artículo específico para este aviso; suele estar ligado a un conector concreto del Data Hub.
- El menú de clic derecho no muestra transformaciones → El conector correspondiente no está instalado o la entidad no es del tipo correcto.

## Alternativas

Maltego conviene cuando necesitas ver relaciones entre muchos datos y presentarlas de forma visual, y puedes vivir con los límites del plan gratuito o pagar una licencia. Si prefieres software libre y trabajar por terminal, SpiderFoot automatiza búsquedas parecidas sin límites de créditos. Para indicadores técnicos (IP, dominios, archivos) en un entorno propio, IntelOwl o Cortex encajan mejor.
