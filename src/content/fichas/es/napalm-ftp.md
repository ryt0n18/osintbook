---
titulo: "Napalm FTP"
descripcion: "Buscador de ficheros en servidores FTP con acceso anónimo, según listados de terceros. Su web bloquea las comprobaciones: ficha sin prueba. Riesgo alto."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Napalm FTP es un buscador web de ficheros que están en **servidores FTP públicos**, es decir, servidores a los que se
entra sin usuario y contraseña. Según listados de terceros, indexa millones de ficheros y permite buscarlos y descargarlos.

Su uso legítimo y más útil es **defensivo**: comprobar si tu propio servidor FTP tiene ficheros accesibles sin
autenticación. Si tu servidor aparece en un buscador así, cualquiera puede encontrar lo que hay dentro.

**Esta ficha no tiene prueba.** Su web responde con error 403 a cualquier comprobación automática, y no hemos podido
ver su interfaz. Lo que sigue se basa en listados de terceros, no en documentación del propio servicio.

## Instalación

No se instala. Se usa desde [searchftps.net](https://www.searchftps.net/) en el navegador. Según un listado de terceros,
es un servicio web gratuito.

## Ejemplo práctico

Caso: revisar que tu servidor FTP no deja acceso anónimo a ficheros sensibles. Usamos `ftp.ejemplo.test`, un dominio reservado.

1. Comprueba si tu servidor admite acceso anónimo con un listado de su raíz. Este comando **solo lista** y no descarga nada:

   ```bash
   curl -s --user anonymous: ftp://ftp.ejemplo.test/
   ```

2. Si devuelve un listado, el acceso anónimo está abierto. Revisa qué hay y quita del acceso público lo que no deba estar.
3. Después, mira si tu dominio aparece en buscadores de servidores FTP abiertos. Si la web de Napalm ofrece una búsqueda
   por nombre de servidor o dominio, úsala; no hemos podido verificar esa función.

**No mostramos salida:** no hemos consultado el servidor de ningún tercero ni la web de Napalm.

## Requisitos y limitaciones

- **Sin prueba**: su web bloquea las comprobaciones automáticas, y la ficha no describe su interfaz.
- **Estado no verificado**: la web responde, pero no hemos podido ver su contenido, así que no confirmamos que siga
  indexando servidores.
- Los listados de terceros la describen como gratuita. No la hemos podido comprobar.
- Los ficheros de servidores abiertos pueden contener **datos de personas**, contraseñas o documentos privados. No los
  descargues ni los uses.
- **Riesgo alto.** Un buscador así facilita encontrar datos de otros. Úsalo solo para revisar tus propios servidores.

## Errores frecuentes

- **El comando `curl` pide datos o devuelve error** → el servidor no admite acceso anónimo, que es lo deseable.
- **Tu servidor aparece en un buscador** → quita el acceso anónimo y revisa qué ficheros estaban expuestos.
- **La web no carga o devuelve 403** → es el comportamiento que observamos con herramientas automáticas. Prueba desde un
  navegador normal, sin automatizaciones.

## Alternativas

Para comprobar si tu servidor es visible desde internet en general, Shodan busca servicios expuestos por dirección IP.
