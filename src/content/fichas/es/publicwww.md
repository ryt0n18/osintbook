---
titulo: "PublicWWW"
descripcion: "Buscador del código fuente de webs: encuentra qué sitios usan un fragmento de HTML, JavaScript o CSS, un identificador o una tecnología concreta."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

PublicWWW es un **buscador del código fuente de las webs**. Google indexa lo que ves en una página; PublicWWW indexa lo que hay *detrás*: el HTML, el JavaScript y el CSS. Según su portada, tiene más de mil millones de páginas indexadas y permite buscar cualquier fragmento alfanumérico, firma o palabra dentro de ese código.

Eso permite preguntas que un buscador normal no responde:

- ¿Qué otros sitios usan **el mismo identificador de analítica** o de publicidad? Los sitios que comparten uno suelen tener el mismo dueño.
- ¿Quién ha **copiado el código de mi web**, por ejemplo para montar un clon de phishing?
- ¿Qué sitios usan una **librería o plataforma concreta** en una versión que ahora tiene un fallo?
- ¿Qué sitios enlazan o mencionan mi marca en su código?

La portada ofrece también consultas «similares a» un sitio (`like:`), por país (`site:de`) y con expresiones regulares. Los resultados se ordenan por popularidad del sitio.

## Instalación

No se instala: es una web (https://publicwww.com/). Según su portada, ofrece además una API para desarrolladores y un servidor MCP para asistentes de IA.

## Ejemplo práctico

Caso: eres responsable de la web de una asociación (`example.org`) y temes que alguien haya copiado su página de donaciones. Tu página tiene en su código una cadena única, por ejemplo el identificador de tu formulario, `donaciones-demo-4821`.

1. Abre PublicWWW y escribe la cadena entre comillas en el buscador:

   ```text
   "donaciones-demo-4821"
   ```

2. Mira el resultado: debería aparecer tu propio dominio. Cualquier **otro** dominio que aparezca está usando el mismo fragmento de código.
3. Para acotar, añade un país con `site:`, por ejemplo `"donaciones-demo-4821" site:de`.
4. Abre cada dominio sospechoso y compara. Si es un clon, denúncialo al proveedor de alojamiento y avisa a tus donantes.
5. Repite con otra cadena propia (una URL de imagen, un comentario del código) para afinar.

El servicio pide una comprobación en el navegador antes de mostrar resultados, así que no se incluye aquí una salida real.

## Requisitos y limitaciones

- Según su portada, los sitios de los primeros 1.000.000 por popularidad se muestran gratis; los 3.000.000 primeros requieren registrarse, y el resto, un plan de pago.
- Hasta 1.000.000 de resultados por búsqueda, según tu plan, y descarga en CSV.
- Solo ve el código que sirve la página; no el de los servidores.
- Es un índice y puede no reflejar la última versión de una página.
- Que dos sitios compartan un identificador es un indicio, no una prueba de que tengan el mismo dueño: se pueden copiar identificadores.

## Errores frecuentes

- **No sale ningún resultado** → la cadena es demasiado específica o lleva caracteres especiales. Prueba con un trozo más corto y entre comillas.
- **Salen miles de resultados sin interés** → la cadena es demasiado común (por ejemplo, `jquery`). Usa algo único de la página que buscas.
- **No salen los sitios pequeños** → los menos populares solo se muestran en los planes de pago.

## Alternativas

NerdyData hace algo muy parecido, con más orientación a listas de empresas por tecnología. Si lo que quieres es analizar **una página concreta** (qué carga, a qué dominios llama), urlscan.io es más directo. Para repositorios de código, y no páginas web, mira searchcode.
