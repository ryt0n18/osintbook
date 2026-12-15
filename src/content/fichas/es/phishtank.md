---
titulo: "PhishTank"
descripcion: "Registro colaborativo de direcciones de phishing, mantenido por Cisco Talos. Cómo comprobar una URL en su web y con su API de consulta."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

PhishTank es un registro colaborativo de direcciones de **phishing**, páginas que imitan a un banco, a una red social o a un servicio para robar credenciales. Cualquiera puede enviar un enlace sospechoso y la comunidad lo puede verificar. Lo mantiene Cisco Talos.

Sirve para saber si una dirección ya ha sido señalada como phishing, y para documentar páginas que imitan a una marca en una investigación.

Conviene distinguir dos cosas que muestra el servicio: que una URL **esté en la base de datos** (alguien la ha enviado) y que esté **verificada** (la comunidad ha confirmado que es phishing). Una URL puede estar en la base y no estar verificada.

## Instalación

No hay nada que instalar. Se usa desde la web (`https://www.phishtank.com`) o desde su API de consulta, que es lo que mostramos aquí con `curl`. La clave de API es opcional, pero sin ella el límite de peticiones es mucho más bajo. Según la documentación, el User-Agent debe tener el formato `phishtank/<usuario>`. Registrarte es gratis y es necesario para verificar envíos o reportar sitios.

## Ejemplo práctico

Comprobamos `https://example.com/`, un dominio reservado, con la API:

```bash
curl -s -A "phishtank/usuario_de_ejemplo" \
  --data-urlencode "url=https://example.com/" \
  "https://checkurl.phishtank.com/checkurl/"
```

Salida real del 12 de diciembre de 2026, sin clave y recortada:

```xml
<results>
  <url0>
    <url>https://example.com/</url>
    <in_database>true</in_database>
    <phish_id>7216639</phish_id>
    <verified>false</verified>
  </url0>
</results>
```

La lectura es: el dominio aparece en la base porque alguien lo envió, pero **no está verificado**. Eso no confirma phishing. El campo `phish_detail_page` lleva a la ficha del envío, donde puedes ver el historial. Cruza siempre el resultado con otra fuente antes de concluir nada.

Lo que consultas se envía al servicio. No pegues en la URL enlaces con tokens o datos personales.

## Requisitos y limitaciones

- Gratuito. Para consultar no hace falta cuenta; para enviar o verificar, sí.
- Los datos son aportados por la comunidad: que una URL no aparezca **no** significa que sea segura.
- La web principal bloquea las peticiones automáticas. Para la web, usa el navegador; la API sigue disponible por `curl`.
- Las listas son de phishing, no de otros tipos de malware. Para otros riesgos, consulta un agregador.

## Errores frecuentes

- **`You must supply a URL to use this function`** → la petición no lleva el parámetro `url`, o va vacío. Usa `--data-urlencode "url=..."`.
- **Error 509** → has superado el límite de peticiones. Espera o usa una clave de API.
- **Respuesta `in_database` sin `verified`** → la URL está en el registro, pero sin verificar. Trátala como un aviso, no como una confirmación.
- **Sin resultado para una URL maliciosa** → la base depende de los envíos. Si sospechas de un enlace, mejor analizarlo con varias herramientas.

## Alternativas

VirusTotal agrega varias listas y motores a la vez, así que es una buena segunda opinión. URLVoid compara decenas de listas de reputación para un dominio. Ninguna de las dos sustituye al análisis de la propia página.
