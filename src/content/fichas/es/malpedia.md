---
titulo: "Malpedia"
descripcion: "Base de datos de familias de malware, con sus nombres alternativos, grupos que las usan y la información técnica publicada. Mantenida por Fraunhofer FKIE."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Malpedia es una **biblioteca de referencia** sobre familias de malware. Cada familia tiene una ficha con su nombre oficial, los nombres que le dan otros fabricantes de antivirus (sinónimos), los grupos que se le atribuyen, una descripción y las referencias: informes, artículos y publicaciones de investigación.

En una investigación sirve para **identificar** un programa malicioso del que ya tienes un nombre, por ejemplo el que aparece en un informe de antivirus o en un registro de incidentes, y para leer el contexto de esa familia antes de decidir qué hacer. No ejecuta ni analiza nada por ti: es un catálogo de conocimiento.

Es un servicio gratuito de Fraunhofer FKIE, el instituto alemán de investigación en seguridad, y su objetivo declarado es ayudar a identificar malware con rapidez y contexto útil.

## Instalación

No hay nada que instalar. Se usa desde el navegador en malpedia.caad.fkie.fraunhofer.de. El resumen general y las familias recientes son visibles sin cuenta, y cada familia tiene su página propia con la descripción y las referencias.

Para algunas partes, como las muestras de malware o las reglas YARA no públicas, hace falta una cuenta. Según su propia web, esas cuentas se conceden por invitación. Esta ficha no crea ninguna cuenta.

## Ejemplo práctico

Supongamos que en un informe aparece el nombre `Lumma`, un ladrón de información, y quieres saber qué se dice de él:

1. Entra en la biblioteca y busca el término en el buscador de familias.
2. Abre la familia `win.lumma`. La ficha indica que es un programa para Windows (el prefijo `win.`), sus nombres alternativos (por ejemplo LummaC2) y los grupos que se le atribuyen.
3. Revisa la sección de referencias para encontrar los informes originales y compararlos con lo que dice el informe que tienes entre manos.

Comprobado en la prueba: la página `https://malpedia.caad.fkie.fraunhofer.de/details/win.lumma` responde y muestra la descripción, los sinónimos, el grupo atribuido y las referencias de la familia; una de ellas es de mayo de 2026.

## Requisitos y limitaciones

- La mayor parte del contenido público es de lectura, pero algunas partes requieren cuenta y esas cuentas se conceden por invitación.
- Es una biblioteca de **atribuciones**. Una familia puede tener varios grupos atribuidos o cambiar con el tiempo, así que conviene leer la referencia original y no quedarse con el resumen.
- No sustituye a un análisis técnico ni a un antivirus.

## Errores frecuentes

- **No encuentras una familia por el nombre que te dio el informe** → busca también por sinónimos y por el nombre del grupo. Un mismo programa suele tener varios nombres según el fabricante.
- **Las páginas no muestran nada útil o te piden iniciar sesión** → algunas secciones requieren cuenta. Usa la parte pública y las referencias enlazadas.
- **Confundir la familia con una variante** → Malpedia agrupa por familia; las variantes concretas se distinguen por sus hashes en los informes originales.

## Alternativas

VirusTotal es la alternativa más conocida: busca un fichero o un hash y muestra la detección de varios antivirus, aunque no ofrece el contexto de familia y grupos de la misma forma. Jotti también permite consultar un hash, aunque sin contexto. Para comprobar un fichero concreto, empieza por esos servicios; para entender una familia, Malpedia es la referencia.
