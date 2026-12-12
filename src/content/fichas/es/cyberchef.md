---
titulo: "CyberChef"
descripcion: "La «navaja suiza» para transformar datos en el navegador: decodificar Base64, calcular hashes, neutralizar URL, extraer IP… Gratis y libre."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

CyberChef es una aplicación web para **transformar datos** sin programar. La creó el GCHQ, el servicio de
inteligencia de comunicaciones británico, y la publica como software libre. Tiene cientos de **operaciones**:

- codificar y decodificar (Base64, hexadecimal, URL…);
- calcular hashes;
- comprimir y descomprimir;
- cifrar y descifrar con claves que ya tienes;
- convertir fechas;
- extraer IP, correos o URL de un texto, y muchas más.

Las operaciones se encadenan en una **receta**: la salida de una pasa a la siguiente. Una receta se puede guardar,
o compartir como enlace.

En OSINT y análisis de amenazas sirve para:

- Decodificar parámetros sospechosos de un enlace de phishing.
- Sacar todas las URL o IP de un texto largo.
- **Neutralizar** (desactivar) direcciones peligrosas antes de pegarlas en un informe.
- Identificar qué codificación tiene un dato con la operación **Magic**.

Todo el procesado ocurre **en tu navegador**: los datos no se envían a ningún servidor.

## Instalación

No hace falta instalar nada: abre la [web oficial](https://gchq.github.io/CyberChef/) y empieza.

Si vas a trabajar con datos delicados o sin conexión, tienes dos opciones:

- Descargar la versión empaquetada desde la página de versiones (un `.zip` que se abre con el navegador).
- Ejecutarla con Docker usando la imagen oficial: el comando aparece en esta ficha. Después abre
  `http://localhost:8080`.

## Ejemplo práctico

Imagina que te llega un enlace sospechoso: `https://login.example.com/?u=YW5hQGV4YW1wbGUuY29t`. Ese parámetro `u`
parece Base64.

1. Pega `YW5hQGV4YW1wbGUuY29t` en **Input**.
2. Arrastra la operación **From Base64** a la receta.

Resultado de la prueba (versión publicada el 12/12/2026 en la web oficial):

```text
Input:  YW5hQGV4YW1wbGUuY29t
Output: ana@example.com
```

El enlace llevaba el correo de la víctima, señal típica de un phishing dirigido. Para citar la dirección en un
informe sin que nadie la abra por error, cambia la receta por **Defang URL**:

```text
Input:  https://login.example.com/?u=YW5hQGV4YW1wbGUuY29t
Output: hxxps[://]login[.]example[.]com/?u=YW5hQGV4YW1wbGUuY29t
```

La dirección de la web cambia con cada receta (`#recipe=…&input=…`). Así puedes guardarla o compartirla, pero
recuerda que **el enlace incluye tus datos de entrada**.

## Requisitos y limitaciones

- Un navegador moderno. Los archivos muy grandes pueden ir lentos o agotar la memoria de la pestaña.
- No «rompe» cifrados: para descifrar algo con AES o similares necesitas la clave.
- **Magic** propone transformaciones probables, pero se equivoca. Comprueba el resultado.
- Hay tantas operaciones que al principio cuesta encontrarlas: usa el buscador del panel de la izquierda.

## Errores frecuentes

- **La salida sale con caracteres raros** → la entrada no estaba en esa codificación, o hace falta otra operación
  antes. Prueba **Magic** para que te sugiera la receta.
- **La operación da error o la salida sale vacía** → sobran espacios o saltos de línea, o el texto usa la variante para URL
  (con `-` y `_`). Cambia el alfabeto en las opciones de la operación.
- **Al compartir un enlace, el otro ve otra entrada** → el parámetro `input` del enlace va en Base64. Copia el
  enlace desde la propia web, no lo escribas a mano.
- **La versión descargada no abre** → descomprime el `.zip` entero y abre el `.html` desde la carpeta, no desde el
  visor del archivo comprimido.

## Alternativas

CyberChef no tiene rival para manipular datos sin programar. Para analizar una URL o un archivo sospechoso entero,
combínalo con urlscan.io (qué hace una web al abrirla) o VirusTotal (qué dicen los antivirus).
