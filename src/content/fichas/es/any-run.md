---
titulo: "ANY.RUN"
descripcion: "Sandbox interactiva en línea para ver cómo se comporta una muestra de malware: procesos, red y archivos, con un plan gratuito limitado."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

ANY.RUN es una **sandbox interactiva**: subes un archivo o una URL, el servicio lo ejecuta dentro de una máquina
virtual y tú ves lo que hace en tiempo real. Puedes manejar la máquina con el ratón y el teclado, ver el árbol de
procesos, el tráfico de red y los archivos que el programa crea o modifica.

En una investigación sirve para entender qué hace un archivo sospechoso (un documento con macros, un instalador
dudoso, un enlace de descarga) sin ejecutarlo en tu equipo. El resultado incluye un veredicto, etiquetas de la
amenaza y los indicadores que puedes exportar.

Es un servicio comercial con un plan **Community** gratuito. Según su página de planes, ese plan incluye una parte de
las funciones del sandbox (la web lo cifra en un 20 %). Los planes de pago se negocian con ventas.

## Instalación

No hace falta instalar nada para usar la web: entra en [any.run](https://any.run), regístrate en el plan Community y
crea un análisis desde el panel.

Si quieres automatizarlo, existe un SDK oficial para Python que usa tu clave de API:

```bash
pip install anyrun-sdk
```

La clave se usa tal cual, sin prefijo, según la documentación del SDK.

## Ejemplo práctico

Quieres analizar un archivo de prueba antivirus (el estándar EICAR, que no es malicioso pero las herramientas lo
detectan como si lo fuera). Así se hace desde la web:

1. Entra en tu cuenta y crea un análisis nuevo.
2. Sube el archivo `eicar_prueba.com` y elige el sistema operativo de la máquina virtual (por ejemplo, Windows).
3. Revisa el veredicto que aparece en la parte superior de la sesión.
4. Abre el árbol de procesos para ver qué proceso lanzó el archivo.
5. Exporta el informe o los indicadores si los necesitas para otra herramienta.

Aquí no se muestra una salida: el ejemplo describe los pasos sin resultado concreto.

## Requisitos y limitaciones

- Necesitas cuenta para usar el sandbox.
- El plan gratuito tiene límites de tiempo de máquina virtual, tamaño de archivo y funciones. Las cifras cambian con
  el tiempo: consulta la página de planes antes de planificar un análisis largo.
- Cuidado con la privacidad. Según el modo de análisis elegido, el resultado puede quedar visible en la base pública de
  informes. No subas documentos con datos reales de personas u organizaciones.
- Ejecutar muestras de malware siempre implica riesgo. Usa el servicio en lugar de tu equipo, no en paralelo a él.

## Errores frecuentes

- **El archivo no se analiza o da error de tamaño** → el plan gratuito limita el tamaño. Comprime el archivo o usa un
  plan de pago.
- **La clave del SDK no funciona** → usa la clave sin prefijo, tal como aparece en tu cuenta.
- **Dudas sobre si el análisis es público** → revisa el modo de privacidad antes de enviar el archivo, no después.

## Alternativas

**Hybrid Analysis** ofrece una sandbox gratuita de la comunidad, parecida en uso, con menos funciones interactivas.
Para comprobar un hash sin ejecutar nada, **VirusTotal** suele ser el primer paso.
