---
titulo: "Robtex"
descripcion: "Consulta gratuita de DNS, IP, WHOIS y reputación de dominios y direcciones IP, con historial DNS. Sirve para ver la red en la que está un dominio."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Robtex es un servicio web que muestra cómo se relacionan dominios, nombres de servidor, direcciones IP y redes. Para un
dominio te enseña sus registros DNS, los servidores de correo y de nombres que usa, las IP a las que apunta y qué otros
dominios comparten esas IP. Para una IP, te dice qué nombres la usan y a qué red pertenece.

Es útil para entender la infraestructura de un dominio de un solo vistazo: si tu web y tu correo viven en el mismo
proveedor, si un servidor de nombres es el que esperas o si una IP aloja muchos dominios sin relación entre sí. Robtex
también guarda un historial de observaciones DNS que permite ver cómo cambió la configuración con el tiempo.

El uso básico es gratuito y no pide cuenta. El sitio ofrece además una API y un servidor MCP para programas, con sus
propias condiciones.

## Instalación

No hay nada que instalar. Abre [robtex.com](https://www.robtex.com/), escribe el dominio o la IP en el buscador y revisa
las secciones de la página: DNS, IP, WHOIS y reputación. Para consultas automatizadas, la documentación de la API está en
la propia web.

## Ejemplo práctico

Caso: quieres comprobar con qué red y con qué servidores de nombres trabaja tu dominio. Usamos `example.com`, reservado
para ejemplos.

1. Abre la consulta de `example.com` en `https://www.robtex.com/dns-lookup/example.com`.
2. Revisa los registros DNS que aparecen: servidores de nombres (NS), correo (MX) y las IP asociadas.
3. Pulsa una de las IP para ver la red a la que pertenece y qué otros dominios la usan.
4. Mira la sección de WHOIS si necesitas la fecha de registro o el registrador.

No se incluye una salida de texto: la página es visual y cambia con el tiempo. Lo que tienes que comparar es que los
servidores de correo y de nombres son los que esperas.

## Requisitos y limitaciones

- Solo un navegador. No hace falta cuenta para las consultas básicas.
- Muestra lo que ha visto de cada dominio. Un dominio poco visible puede tener pocos datos.
- Las IP compartidas por muchos dominios (un alojamiento compartido, por ejemplo) no indican que esos dominios estén
  relacionados entre sí.
- Los datos de WHOIS pueden estar ocultos por privacidad.

## Errores frecuentes

- **Aparecen muchos dominios junto a una IP y no reconoces ninguno** → es normal en alojamientos compartidos. Fíjate en
  el servidor de nombres y en el proveedor de la red, no solo en la lista.
- **La sección de WHOIS sale vacía** → el registro está protegido por privacidad o el dominio es muy reciente.
- **Un registro DNS antiguo sigue apareciendo** → el historial guarda observaciones pasadas. Compáralo con el DNS actual
  antes de dar un cambio por hecho.

## Alternativas

DNSdumpster ofrece una vista parecida de subdominios y registros DNS, con mapa de red. Domain Dossier reúne WHOIS y DNS
en un solo formulario. Para revisar la misma IP en buscadores de servicios expuestos, Shodan es la alternativa habitual.
