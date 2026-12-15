---
titulo: "ZoomEye"
descripcion: "Buscador de dispositivos y servicios expuestos en Internet, con web, API y línea de comandos. Plan gratuito con cuota; la API necesita cuenta y clave."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

ZoomEye es un buscador de activos de Internet de Knownsec. Indexa dispositivos, servicios y puertos que responden en Internet, y permite buscarlos por campos como el producto, el puerto, el país o el tipo de servicio. Su documentación lo describe como una herramienta para hacer búsquedas masivas de dispositivos y servicios de la red y para integrar esos datos en sistemas de gestión de superficie de ataque.

Funciona como Shodan: consultas un índice que ya existe, así que lo que se envía a la máquina investigada es nada. En una investigación sirve para ver qué servicios tiene publicados una organización o una red que administras, o para comprobar si tu propia infraestructura aparece indexada y con qué versión.

El uso debe ser defensivo y acotado: busca tus activos o los de organizaciones que tengas autorización para estudiar. Ver un dispositivo indexado no te da permiso para acceder a él.

## Instalación

Primero necesitas una cuenta en [zoomeye.ai](https://www.zoomeye.ai). Tu clave API aparece en tu perfil (`https://www.zoomeye.ai/profile`). Después instala el cliente oficial y guarda la clave:

```bash
pip3 install zoomeyeai
zoomeyeai init -apikey "TU_CLAVE"
zoomeyeai info
```

El comando `info` muestra tu cuenta y tu cuota restante. El cliente, que es software libre con licencia GPLv2, está en el repositorio oficial del proyecto. La última versión publicada en PyPI es la 3.0.1, de febrero de 2025.

## Ejemplo práctico

Un detalle útil para entender cómo funciona la API: si llamas a un endpoint sin clave, responde con un error de autenticación. Así lo comprobamos con el endpoint de datos de la cuenta, sin clave:

```bash
curl -X POST https://api.zoomeye.ai/v2/userinfo -w '\nHTTP %{http_code}\n'
```

La respuesta fue:

```text
{"code": 50000, "error": "login_required", "message": "Missing API key. Send the header \"API-KEY: <your key>\". Create or view your key at https://www.zoomeye.ai/profile"}
HTTP 401
```

Con tu clave ya instalada, una búsqueda desde la terminal tiene esta forma. Las consultas se escriben entre comillas y los campos disponibles están en la documentación oficial (`https://www.zoomeye.ai/doc`):

```bash
zoomeyeai search 'app:"nginx"' -pagesize 5
```

Aquí no se muestra la salida de la búsqueda: depende de tu clave y cambia con el tiempo.

## Requisitos y limitaciones

- Cuenta y clave API. Sin clave, la API responde con error 401, como en el ejemplo.
- Plan gratuito con cuota mensual de puntos. Los límites y los precios cambian, así que consulta la página de precios de [zoomeye.ai](https://www.zoomeye.ai/pricing) y `zoomeyeai info` para tu cuenta.
- Solo ve lo que el buscador ha indexado. Los datos pueden estar desfasados y un servicio que acaba de cambiar puede aparecer con información antigua.
- El servicio es propietario. Solo el cliente de línea de comandos y la librería de Python son software libre.

## Errores frecuentes

- **Error `login_required` o HTTP 401** → falta la cabecera `API-KEY` o la clave no es válida. Cópiala de nuevo desde tu perfil.
- **`zoomeyeai: command not found`** → pip instaló el paquete en otro Python. Activa el entorno donde lo instalaste o usa `python3 -m pip install zoomeyeai`.
- **La búsqueda no devuelve nada** → revisa la sintaxis de la consulta en la documentación. Un campo mal escrito o unas comillas mal puestas cambian el resultado.
- **Te quedas sin cuota** → mira los puntos que te quedan con `zoomeyeai info` antes de lanzar búsquedas grandes.

## Alternativas

Shodan y Censys hacen un trabajo parecido: buscan servicios y dispositivos en Internet a partir de un índice propio. Conviene probar varios, porque cada uno indexa un conjunto distinto de direcciones y puertos. Si tu objetivo es un dominio concreto, compara los resultados de los tres antes de sacar conclusiones.
