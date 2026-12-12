---
titulo: "Pulsedive"
descripcion: "Plataforma de inteligencia de amenazas que puntúa IP, dominios y URL con datos de escaneos. Qué se ve sin cuenta y qué exige la API."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Pulsedive es una plataforma de inteligencia de amenazas. Consultas un **indicador** (una IP, un dominio o una URL) y ves su nivel de riesgo, las amenazas con las que aparece relacionado y los datos que la plataforma ha recogido con escaneos: registros DNS, WHOIS, cabeceras HTTP, certificados.

Cada indicador acumula propiedades con fecha. Eso permite ver cómo ha cambiado un dominio con el tiempo, algo útil para detectar infraestructura que se reutiliza en campañas.

## Instalación

No hay software que instalar. Se usa desde la web, con búsquedas como `https://pulsedive.com/indicator/?ioc=example.com`, o desde la API. La documentación está en `docs.pulsedive.com`. El endpoint de indicadores es `/api/indicator.php`, y la API requiere una clave que se obtiene con la cuenta.

## Ejemplo práctico

Quieres saber qué sabe Pulsedive de un dominio que aparece en un correo, `example.com` en este caso:

1. Abre `https://pulsedive.com/indicator/?ioc=example.com`.
2. Mira el nivel de riesgo y la fecha del último escaneo.
3. Revisa las propiedades agrupadas por tipo de escaneo: DNS, WHOIS, certificados.
4. Compara con una segunda fuente, por ejemplo VirusTotal o URLVoid.

No mostramos una salida: la ficha del indicador se carga con JavaScript y no pudimos leer sus datos sin sesión. La API la hemos documentado, pero no la hemos ejecutado con una clave.

## Requisitos y limitaciones

- Para la mayoría de acciones hace falta una cuenta. La cuenta gratuita permite enviar indicadores y añadir comentarios.
- La API y las exportaciones dependen del plan. Según la web, el plan de pago para uso no comercial cuesta 29 dólares al mes en el momento de esta ficha, y la exportación masiva está en el plan de feeds, orientado a uso comercial.
- Los datos proceden de escaneos y de terceros. Un nivel de riesgo es una pista, no un veredicto.

## Errores frecuentes

- **El indicador no tiene datos** → puede que nunca se haya escaneado. Prueba a enviarlo para análisis si tu cuenta lo permite, o consulta otras fuentes.
- **La página aparece vacía o avisa de navegador no compatible** → la web necesita JavaScript y un navegador actualizado.
- **La API responde con error de autenticación** → la clave es incorrecta, o tu plan no incluye ese endpoint.

## Alternativas

VirusTotal tiene más motores de análisis y una API bien documentada, así que es la alternativa natural. Para flujos automáticos de enriquecimiento de incidentes, Cortex e IntelOwl permiten conectar varias fuentes a la vez.
