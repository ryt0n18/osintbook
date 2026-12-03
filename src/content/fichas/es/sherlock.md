---
titulo: Sherlock
descripcion: "Busca un nombre de usuario en más de 400 webs y redes sociales desde la terminal. Gratis, de código abierto y fácil de instalar."
actualizada: 2026-12-03
---

## Qué es y para qué sirve

Sherlock es un programa de línea de comandos que comprueba si un **nombre de usuario** existe en cientos de
webs: redes sociales, foros, plataformas de vídeo, tiendas de código… Le das un alias y te devuelve la lista
de sitios donde parece haber una cuenta con ese nombre, con el enlace a cada perfil.

Sirve para el primer paso de muchas investigaciones: saber dónde aparece un alias antes de mirar perfil por
perfil. También es útil al revés, para **auditarte a ti mismo**: ver qué cuentas antiguas tuyas siguen
abiertas con el mismo nombre de usuario.

Está escrito en Python, lo mantiene la comunidad del Sherlock Project y la lista de sitios se actualiza a
menudo. No necesita cuentas ni claves de API.

## Instalación

La forma recomendada por el proyecto es **pipx**, que instala la herramienta en su propio entorno de Python
sin tocar el resto del sistema. Si no tienes pipx, instálalo primero desde el gestor de paquetes de tu
sistema. Después basta con un comando, el mismo en Linux, macOS y Windows.

Con **Docker** no instalas nada en el equipo: descargas la imagen oficial y la ejecutas con el nombre de
usuario al final. Cada búsqueda crea un contenedor que se borra al terminar.

Para comprobar que funciona, ejecuta `sherlock --version`. Esta ficha se probó con la versión 0.16.2 en
Linux, instalada desde PyPI.

## Ejemplo práctico

Queremos saber en qué sitios aparece el alias ficticio `osintbook_demo`, pero solo en unos pocos para ir
rápido:

```bash
sherlock osintbook_demo --site GitHub --site Reddit --site Wikipedia --print-all
```

Salida resumida:

```text
[*] Checking username osintbook_demo on:
[-] GitHub: Illegal Username Format For This Site!
[+] Reddit: https://www.reddit.com/user/osintbook_demo
[+] Wikipedia: https://en.wikipedia.org/wiki/Special:CentralAuth/osintbook_demo?uselang=qqx
[*] Search completed with 2 results
```

- `[+]` significa que el sitio respondió como si la cuenta existiera. **No es una confirmación**: abre cada
  enlace y comprueba que el perfil existe y tiene actividad.
- `[-]` indica que no se encontró, o que el alias no es válido en ese sitio (GitHub no admite guiones bajos).
- Sin `--site`, Sherlock revisa todos los sitios de su lista; tarda unos minutos.
- Por defecto guarda los resultados en `osintbook_demo.txt`. Con `--csv` o `--xlsx` los exporta a una hoja
  de cálculo.

## Requisitos y limitaciones

- Necesita Python 3 (o Docker) y conexión a internet.
- Solo comprueba **nombres de usuario exactos**. Un alias con una letra distinta es otra búsqueda. Puedes
  probar variantes con `{?}`: `osintbook{?}demo` prueba `_`, `-` y `.`.
- Que exista una cuenta con ese nombre no dice **quién** está detrás. Dos personas pueden usar el mismo alias.
- Algunas webs bloquean las comprobaciones automáticas o cambian su diseño. Eso produce falsos positivos y
  falsos negativos hasta que el proyecto actualiza su lista.
- Al terminar, la versión actual muestra un mensaje de un patrocinador. No forma parte de los resultados.

## Errores frecuentes

- **`sherlock: command not found` tras instalar con pipx** → ejecuta `pipx ensurepath` y abre una terminal
  nueva.
- **Muchos resultados `[+]` que luego no existen** → son falsos positivos. Revisa a mano cada enlace y, si un
  sitio falla siempre, quítalo de la búsqueda con `--site` para el resto.
- **La búsqueda se queda colgada en algunos sitios** → baja el tiempo de espera con `--timeout 10`.
- **El paquete de tu distribución da errores** → el proyecto avisa de que algunos paquetes de terceros
  (Ubuntu 24.04, ParrotOS) están rotos. Usa pipx o Docker.

## Uso legal y responsable

Buscar un alias en webs públicas es legal en la mayoría de países, pero **juntar perfiles para vigilar,
acosar o exponer a alguien no lo es**. En la UE, recopilar datos de una persona identificable entra en el
RGPD aunque los datos sean públicos. Úsalo para auditar tus propias cuentas, en investigaciones con un
propósito legítimo o con permiso de la persona. Lee nuestra [guía de ética](/es/etica/) antes de investigar a
alguien.

## Alternativas

Elige Sherlock si quieres algo sencillo, gratuito y que funcione sin conexión a servicios de terceros. Si
necesitas cubrir muchos más sitios o sacar datos del perfil (nombre, foto, enlaces), mira herramientas más
completas como Maigret. Si no quieres instalar nada, hay buscadores web de nombres de usuario que hacen una
comprobación parecida desde el navegador.
