---
titulo: "DNSdumpster"
descripcion: "Servicio web gratuito que lista subdominios y registros DNS de un dominio, con sus IP y redes. Útil para ver la superficie visible de una organización."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

DNSdumpster es una web de **reconocimiento pasivo de DNS**. Escribes un dominio y te devuelve lo que ya se sabe de
él sin tocar sus servidores: **subdominios** (`correo.example.com`, `vpn.example.com`…), registros de correo (MX),
servidores de nombres (NS), textos de configuración (TXT, donde viven SPF y otras comprobaciones), las IP a las que
apunta cada nombre y la red y el país de cada una. Pertenece a HackerTarget, una empresa de seguridad.

Sirve para hacerte una idea rápida de la **superficie visible** de una organización, que normalmente es lo primero
que hay que saber en una auditoría o en una investigación de infraestructura. Úsalo sobre tus propios dominios
para ver qué estás enseñando sin querer: un servidor de pruebas olvidado, un subdominio de una herramienta interna…

Tiene una versión web gratuita y una API para programas.

## Instalación

No se instala nada. Entra en [dnsdumpster.com](https://dnsdumpster.com), escribe el dominio y pulsa el botón de
empezar. Para la API necesitas una cuenta gratuita, de donde sale tu clave.

## Ejemplo práctico

Caso: quieres saber qué subdominios de tu organización (aquí, `example.com`) se ven desde fuera. La búsqueda web
se hace desde el navegador y la API exige clave, así que aquí no se muestra una salida; estos son los pasos.

1. En la web, escribe el dominio y pulsa el botón de empezar. Revisa la lista de nombres con sus IP.
2. Para hacerlo desde la terminal, crea tu cuenta gratuita, copia la clave y lanza la consulta (cámbiala por un
   dominio tuyo):

```bash
curl -H "X-API-Key: TU_CLAVE" https://api.dnsdumpster.com/domain/example.com
```

3. Devuelve un JSON con los registros encontrados, agrupados por tipo (`a`, `cname`, `mx`, `ns`, `txt`). Cada nombre
trae sus IP y, para cada IP, la red a la que pertenece (ASN y rango), el país y, a veces, el *banner* de los
servicios web (el programa que contesta y el título de la página). En la web, además, se dibuja un mapa de los
nombres y sus relaciones.

4. Para seguir, toma las IP y pásalas por un buscador de dispositivos como Shodan, y los subdominios por
crt.sh para ver los certificados emitidos.

## Requisitos y limitaciones

- La búsqueda web es gratuita. La API necesita cuenta y clave; la cuenta gratuita recupera hasta 50 registros por
  dominio y la de pago (Plus), hasta 200, además de más páginas y el mapa en la respuesta, según su documentación.
- La API admite una petición cada dos segundos; si te pasas responde con un error 429.
- No es exhaustivo: depende de las fuentes que usa el servicio. Un subdominio que no aparece puede existir igual.
- Los datos son de fuentes pasivas: pueden estar desactualizados.
- Que un nombre aparezca no significa que puedas probar nada contra él. Limítate a dominios tuyos o a investigación
  que sea legal.

## Errores frecuentes

- **`{"error":"API key is missing"}` (401)** → falta la cabecera `X-API-Key`. Crea la cuenta gratuita y copia la
  clave del panel.
- **`{"error":"Rate limit exceeded"}` (429)** → vas demasiado rápido. Espera al menos dos segundos entre peticiones.
- **Salen pocos subdominios** → la cuenta gratuita corta en 50 registros. Contrasta con otras fuentes antes de dar
  el resultado por completo.

## Alternativas

Para subdominios a partir de certificados, crt.sh es gratuito y no pide cuenta. SpiderFoot automatiza muchas
fuentes a la vez, DNSdumpster entre ellas (tiene un módulo para ello), y Shodan enseña qué hay detrás de cada IP. Lo
razonable es combinar al menos dos fuentes: ninguna ve todo.
