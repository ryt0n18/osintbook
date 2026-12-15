---
titulo: "ActiveDNS"
descripcion: "Buscador web de datos DNS: subdominios de un dominio, búsqueda inversa por IP y consultas por sistema autónomo (ASN). Se presenta como gratuito."
actualizada: 2026-12-15
---

## Qué es y para qué sirve

ActiveDNS es un buscador web de información DNS. Dado un dominio, lista los subdominios que tiene registrados.
También permite la búsqueda inversa: partir de una dirección IP y ver qué dominios apuntan a ella. Y consultas
por ASN, el número que identifica a una red o a un proveedor de conexión.

En una investigación sirve para hacerte una idea de la infraestructura de una organización: qué servicios
tiene, en qué redes están alojados y qué otros dominios comparten servidor. Es un punto de partida para
después comprobar cada dato en su fuente.

## Instalación

No hay nada que instalar. Se usa desde el navegador en su web oficial, [activedns.net](https://activedns.net).
Escribe el dominio, la IP o el ASN en el buscador de la portada y revisa los resultados.

## Ejemplo práctico

Buscamos un dominio reservado, `example.com`, como si fuera el de una organización:

1. En el buscador, escribe `example.com` y pulsa buscar.
2. Revisa la lista de subdominios que aparecen, por ejemplo `www.example.com` o `mail.example.com`.
3. Para una IP de documentación como `192.0.2.10`, la búsqueda inversa mostrará los dominios que la
   referencian, si los hay.

Los datos son los que ActiveDNS tiene indexados. Un subdominio que no aparece no significa que no exista.

## Requisitos y limitaciones

- Un navegador. La web se presenta como un servicio gratuito. Las condiciones de uso son las que indique el
  propio sitio.
- Los resultados dependen de sus fuentes y de cuándo se indexaron. Pueden estar desactualizados.
- Un subdominio que no aparece puede existir igualmente. Y uno que aparece puede llevar tiempo sin usarse.
- Hacer búsquedas masivas o automatizadas puede estar limitado; revisa las condiciones de uso de la web.
- Estos datos son públicos, pero su uso sobre terceros debe tener un propósito legítimo, como auditar tus
  propios dominios.

## Errores frecuentes

- **No aparece un subdominio que sabes que existe.** El índice no lo tiene. Comprueba el registro DNS
  directamente con una herramienta como `dig`.
- **Los resultados parecen antiguos.** La fecha de indexación importa. Confirma el dato en el servicio actual.
- **Una IP da resultados que no esperabas.** Un servidor compartido aloja muchos dominios sin relación entre
  sí. No lo interpretes como una conexión sin comprobarlo.

## Alternativas

Para comprobar un registro concreto de forma directa, `dig` o `nslookup` consultan el DNS sin pasar por un
buscador. Para descubrir subdominios de forma automatizada, las herramientas de enumeración de línea de
comandos son la alternativa habitual.
