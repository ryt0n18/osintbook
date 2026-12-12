---
titulo: "Jotti's malware scan"
descripcion: "Escáner gratuito en el navegador: pasa un fichero por varios antivirus o busca un hash ya analizado. Sus condiciones obligan a valorar qué subes."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Jotti's malware scan es un servicio web gratuito que pasa un **fichero** por varios motores antivirus a la vez y muestra cuáles lo marcan como malicioso. También permite buscar un **hash** (la huella digital de un fichero) de un análisis que ya se haya hecho, sin subir nada.

En una investigación sirve para una comprobación rápida: si un fichero sospechoso ya lo han analizado otros, o si una segunda opinión de varios antivirus confirma lo que dice el tuyo. No sustituye a un antivirus en tu equipo.

Es un servicio privado, sin licencia de software libre, mantenido desde hace años por su autor.

## Instalación

No hay nada que instalar. Se usa desde el navegador, en `virusscan.jotti.org`. Para la búsqueda por hash, ve a la sección «Search hash» de la web.

## Ejemplo práctico

Queremos saber si un fichero ya fue analizado, sin subirlo. Calculamos su hash SHA-256 y lo buscamos. Para la prueba usamos la cadena de prueba **EICAR**, un texto estándar que todos los antivirus marcan a propósito y que no es malicioso:

```bash
sha256sum eicar.txt
# 275a021bbfb6489e54d471899f7db9d1663fc695ec2fe2a2c4538aabf651fd0f  eicar.txt
```

Después, en la sección «Search hash», pegamos ese valor. Al hacer la búsqueda, la web muestra el informe del análisis que ya existía:

```
Status: Scan finished. 14/14 scanners reported malware.
EICAR Test-NOT virus!!!
EICAR-Test-File (not a virus)
Eicar-Test-Signature
EICAR_Test_File
```

Ese informe lo generó otra persona al subir el fichero. Nosotros no subimos nada: solo consultamos el hash. Si el hash no tuviera análisis previo, la web no mostraría informe, y la única forma de obtenerlo sería subir el fichero.

## Requisitos y limitaciones

- **Lo que subes se guarda y se comparte con empresas antivirus.** Según su política de privacidad, los ficheros enviados se almacenan y se comparten con fabricantes de antivirus para mejorar sus detecciones, y pueden ser leídos por analistas. No la uses para documentos personales, datos de terceros ni nada que no quieras que lean otras personas.
- Por envío admite hasta **cinco ficheros** y cada uno hasta **250 MB**, según el propio formulario de subida.
- Solo analiza ficheros, no URLs.
- Un resultado limpio no garantiza que el fichero sea seguro; un resultado con detecciones tampoco prueba por sí solo que sea malicioso.
- No ofrece ayuda para limpiar un equipo infectado.

## Errores frecuentes

- **«Search hash» no devuelve informe** → nadie ha analizado ese fichero antes. Puedes subirlo, pero antes valora la privacidad que hemos descrito.
- **Tu antivirus local da un resultado distinto** → los motores se actualizan a ritmos distintos y pueden diferir en falsos positivos. Compara la fecha de los informes.
- **Te preguntas por un fichero que subiste y no encuentras** → la web no devuelve copias del fichero enviado; su política no permite recuperarlo.

## Alternativas

VirusTotal es la alternativa más conocida: también analiza ficheros y busca hashes, con más motores y una API. Antes de subir cualquier cosa a un servicio así, revisa con cuidado sus condiciones de uso y de privacidad, porque casi todos comparten los ficheros con la industria.
