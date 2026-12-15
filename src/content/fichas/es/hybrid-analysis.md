---
titulo: "Hybrid Analysis"
descripcion: "Sandbox gratuita de la comunidad, operada por CrowdStrike: subes un archivo o una URL y recibes un informe de lo que hace al ejecutarse."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Hybrid Analysis es un servicio en línea para **analizar archivos y URL sospechosos** en una sandbox. Subes la muestra,
el servicio la ejecuta en una máquina virtual y te entrega un informe con su comportamiento: procesos que crea, conexiones
de red, archivos que modifica, técnicas de malware reconocidas y un veredicto.

En una investigación sirve para entender un archivo que te han enviado sin ejecutarlo en tu equipo, o para buscar si
otros han analizado ya ese mismo archivo por su hash. El servicio lo opera CrowdStrike, que también vende la sandbox de
pago en la que se basa (Falcon Sandbox), y la versión comunitaria ofrece un subconjunto de sus funciones.

Tiene además una API para subir archivos y consultar resultados desde tus propios programas.

## Instalación

No hay nada que instalar. Entra en [hybrid-analysis.com](https://hybrid-analysis.com), busca un hash o sube un archivo
desde el formulario de análisis. Para automatizarlo, la API se llama con tu clave, siguiendo su documentación.

## Ejemplo práctico

Te llega un archivo de prueba antivirus, el estándar EICAR, y quieres comprobar qué informa una sandbox sobre él sin
ejecutarlo en tu equipo. Estos son los pasos:

1. Calcula el hash SHA-256 del archivo para buscarlo sin subirlo: `sha256sum eicar_prueba.com`.
2. Busca ese hash en el buscador del servicio. Si alguien lo analizó antes, verás el informe ya generado.
3. Si no aparece, sube el archivo desde el formulario y elige el entorno de análisis.
4. Revisa el veredicto, las etiquetas de amenaza y la lista de procesos y conexiones del informe.
5. Antes de enviar cualquier muestra real, consulta primero su hash en **VirusTotal**: a menudo basta con eso.

Aquí no se muestra una salida: el ejemplo describe los pasos sin resultado concreto.

## Requisitos y limitaciones

- La versión comunitaria es gratuita, pero tiene un límite de subidas al mes. La página comercial de CrowdStrike habla de
  30 al mes; compruébalo en la web antes de contar con ello.
- No todos los formatos de archivo se analizan. Si el tuyo no está soportado, el análisis no saldrá.
- Lo que subes puede quedar visible para la comunidad. No subas documentos con datos reales de personas u organizaciones.
- La sandbox no sustituye a un análisis en entorno aislado: un malware puede detectar la máquina virtual y no mostrar su
  comportamiento real.

## Errores frecuentes

- **El análisis no llega a generar informe** → el formato del archivo puede no estar soportado. Prueba con el archivo
  original, sin comprimir ni renombrar la extensión.
- **Se agotó el cupo de subidas** → espera al siguiente mes o usa un hash para consultar si el archivo ya fue analizado.
- **El veredicto es «sin amenaza» pero el archivo sigue siendo dudoso** → la sandbox no ve todo lo que hace un programa
  en tu entorno. Contrasta con otra fuente y con el análisis de metadatos del archivo.

## Alternativas

**ANY.RUN** ofrece una sandbox interactiva: puedes manejar la máquina virtual mientras el archivo se ejecuta, algo que
Hybrid Analysis no permite. Para comprobar un hash en decenas de antivirus sin subir nada, empieza por **VirusTotal**.
