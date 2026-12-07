---
titulo: "crt.sh"
descripcion: "Busca todos los certificados TLS emitidos para un dominio y descubre sus subdominios sin tocar sus servidores. Gratis y sin registro."
actualizada: 2026-12-05
---

## Qué es y para qué sirve

crt.sh es un buscador de **certificados TLS**: los que permiten que una web funcione con `https`. Desde hace
años, las autoridades que emiten certificados están obligadas a publicarlos en registros públicos llamados
**Certificate Transparency** (transparencia de certificados). crt.sh recoge esos registros y te deja buscar en
ellos por dominio, por organización o por la huella del certificado.

En una investigación sirve para:

- **Descubrir subdominios** de una organización (`dev.`, `vpn.`, `intranet.`…), muchos de los cuales no aparecen
  en buscadores.
- Ver **qué autoridad** emitió cada certificado y entre qué fechas es válido.
- Detectar **certificados sospechosos** emitidos para tu dominio o para dominios que se le parecen.

Es una búsqueda **pasiva**: consultas los registros públicos, no los servidores del dominio, así que su dueño no
ve ninguna visita. Lo opera la autoridad de certificación Sectigo y el código de su base de datos se publica como
software libre.

## Instalación

No hay que instalar nada ni crear cuenta: escribe el dominio en la caja de búsqueda de [crt.sh](https://crt.sh).

Para usarlo desde la terminal, añade `&output=json` a la dirección de la búsqueda y obtendrás los resultados en
JSON, un formato de datos que se procesa fácil con programas como `jq`. No hace falta clave de API.

## Ejemplo práctico

Queremos los subdominios de `example.com`, un dominio reservado para ejemplos. El `%` funciona como comodín:
`%.example.com` significa «cualquier cosa delante de `.example.com`» (en la URL se escribe `%25`).

```bash
curl -s "https://crt.sh/?q=%25.example.com&output=json" | jq -r '.[].name_value' | sort -u
```

Salida resumida:

```text
*.example.com
dev.example.com
example.com
m.example.com
products.example.com
support.example.com
www.example.com
```

- Cada línea es un nombre que aparece en algún certificado. `*.example.com` es un certificado comodín: vale para
  cualquier subdominio, así que no revela nombres concretos.
- Añade `&exclude=expired` para quedarte solo con certificados vigentes: en esta prueba pasamos de 85 a 10.
- En la web, cada fila tiene un enlace al certificado completo, con su emisor (`issuer_name`) y sus fechas
  `not_before` y `not_after`.

## Requisitos y limitaciones

- Solo ve nombres que hayan tenido un **certificado público**. Un subdominio sin `https` o con un certificado
  interno no aparece.
- Los certificados comodín ocultan los nombres concretos que hay detrás.
- Que un subdominio aparezca no significa que siga existiendo: compruébalo después con una consulta DNS.
- El servicio es gratuito y está muy cargado: a veces responde lento o con errores. No está pensado para
  consultas masivas.
- Los resultados pueden incluir ruido: nombres de prueba o direcciones de correo que alguien metió en un
  certificado.

## Errores frecuentes

- **`502 Bad Gateway` o la página no carga** → el servicio está saturado. Espera unos minutos y vuelve a probar.
- **`jq: parse error`** → crt.sh devolvió una página de error en vez de JSON. Ejecuta el `curl` sin `jq` para ver
  qué respondió.
- **No sale ningún subdominio** → recuerda el comodín: busca `%.dominio.com` y no solo `dominio.com`.
- **La búsqueda tarda muchísimo con dominios grandes** → añade `&exclude=expired` o busca un subdominio concreto.

## Alternativas

crt.sh es la forma más directa y gratuita de consultar Certificate Transparency y vale para la mayoría de
investigaciones. Si necesitas una API estable para muchas consultas, hay servicios comerciales que indexan los
mismos registros con límites claros. Para un mapa completo de subdominios, combínalo con herramientas de
enumeración que mezclan varias fuentes (DNS, buscadores, archivos web).
