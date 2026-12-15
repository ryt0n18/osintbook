---
titulo: "Bing"
descripcion: "Buscador de Microsoft con operadores propios, como ip:, inbody: o contains:. Complementa a Google para ver qué más hay alojado en una IP o en un dominio."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Bing es el buscador de Microsoft. Tiene su propio índice, así que **no siempre da lo mismo que Google**. Para OSINT
destaca por sus operadores, descritos en la ayuda oficial de Microsoft:

- `site:` limita a un sitio o dominio; admite agrupar con `OR`.
- `filetype:` y `ext:` filtran por tipo de archivo o extensión.
- `intitle:`, `inbody:` e `inanchor:` buscan una palabra en el título, el cuerpo o el texto de los enlaces.
- `ip:` encuentra sitios alojados en una dirección IP concreta (en formato de cuatro números).
- `language:` y `loc:` limitan por idioma y por país o región.
- `contains:` busca páginas que enlazan a un tipo de archivo.
- Además: comillas para frase exacta, `NOT` o `-` para excluir, `OR` y paréntesis para agrupar.

`NOT` y `OR` van en **mayúsculas**; si no, Bing los ignora. Y solo se usan los 10 primeros términos de la consulta.

## Instalación

No se instala nada: entra en [bing.com](https://www.bing.com). Funciona sin cuenta.

## Ejemplo práctico

Caso defensivo: tu empresa (ficticia) tiene un servidor en `192.0.2.1` y quieres saber **qué sitios web comparten esa
IP**, por ejemplo para detectar un dominio olvidado.

1. Busca `ip:192.0.2.1`. Bing lista las páginas que conoce alojadas en esa dirección.
2. Mira los dominios distintos que aparecen. Anota los que no reconoces.
3. Combina con `site:` para comprobar uno: `ip:192.0.2.1 site:example.org`.
4. Restringe a documentos: `ip:192.0.2.1 filetype:pdf`.
5. Por cada dominio olvidado, decide si hay que mantenerlo, redirigirlo o darlo de baja.

La IP del ejemplo pertenece a un rango reservado para documentación, así que no devolverá nada real: usa la de tu
propio servidor.

## Requisitos y limitaciones

- Bing solo muestra lo que ha indexado; una IP compartida (por ejemplo, tras un servicio de alojamiento masivo)
  mezclará sitios sin relación contigo.
- Los operadores pueden variar según país o región, según Microsoft.
- Un resultado indica que Bing vio una página en algún momento, no que siga viva ni que sea tuya.
- Confirma lo importante en la fuente original.

## Errores frecuentes

- **`NOT` o `OR` no filtran** → escríbelos en mayúsculas.
- **El operador se ignora** → pegado al término, sin espacio (`site:example.com`).
- **`ip:` no devuelve nada** → la dirección debe estar completa, con cuatro números. Prueba con otra IP o con
  `site:` si conoces el dominio.
- **Consulta demasiado larga** → solo se usan los 10 primeros términos: simplifica.

## Alternativas

Google es el primer buscador al que acudir y comparte varios operadores (`site:`, `filetype:`). Yandex indexa
distinto y tiene operadores de fecha e idioma propios. Compara siempre los tres.
