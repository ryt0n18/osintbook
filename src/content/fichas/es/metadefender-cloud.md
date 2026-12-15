---
titulo: "MetaDefender Cloud"
descripcion: "Servicio de OPSWAT que consulta hashes de ficheros y analiza archivos con varios motores antivirus. Cómo usar su API y sus límites gratuitos."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

MetaDefender Cloud es un servicio de OPSWAT que pasa un fichero por varios motores antivirus y devuelve los resultados de cada uno. Para saber si un fichero ya es conocido, no hace falta subirlo: basta con su **hash**, la huella digital que identifica su contenido (SHA-256, por ejemplo). Si el hash tiene informes previos, el servicio los devuelve.

Esto sirve para comprobar un adjunto sospechoso antes de abrirlo, o para saber si un fichero que aparece en una investigación ya ha sido analizado por otros.

## Instalación

No hay software que instalar. Para usar la API necesitas una cuenta gratuita en OPSWAT: la guía de incorporación indica que la clave se consulta en la página de información de la cuenta. Con esa clave envías la cabecera `apikey` en cada petición.

Sin clave, la API responde no autorizado. Lo comprobamos con el hash de EICAR, un fichero de prueba estándar que los antivirus detectan a propósito y que es inofensivo:

```bash
curl -s "https://api.metadefender.com/v4/hash/275a021bbfb6489e54d471899f7db9d1663fc695ec2fe2a2c4538aabf651fd0f"
```

Salida sin clave (HTTP 401):

```json
{"error":{"code":401000,"messages":["Unauthorized"]}}
```

## Ejemplo práctico

Con tu clave, la misma consulta devuelve los resultados por motor para ese hash. No la hemos podido ejecutar con una clave real, así que no mostramos su salida.

```bash
curl -s -H "apikey: TU_CLAVE" \
  "https://api.metadefender.com/v4/hash/275a021bbfb6489e54d471899f7db9d1663fc695ec2fe2a2c4538aabf651fd0f"
```

Pasos para un adjunto que te llega por correo:

1. Calcula su SHA-256 en tu equipo (`sha256sum fichero` en Linux, `Get-FileHash` en PowerShell).
2. Consulta el hash con la API.
3. Si aparece informe, revisa cuántos motores lo marcan y cuándo se analizó.
4. Si no aparece, eso no significa que el fichero sea limpio: solo que el servicio no lo conoce.

Calcular el hash en tu equipo evita subir el fichero a un tercero. Sube un archivo solo si no contiene datos personales ni confidenciales.

## Requisitos y limitaciones

- Cuenta gratuita y clave de API. Según la documentación de OPSWAT, la clave gratuita está pensada para pruebas y uso personal; el uso en producción requiere licencia comercial.
- La clave gratuita tiene un límite de llamadas diario. La documentación explica cómo cuentan las consultas sin resultado, que cuestan más. Las cifras cambian, así que revisa tu cuenta.
- Los endpoints de inteligencia de amenazas de la versión 5 requieren licencia comercial.
- Subir un fichero a un servicio externo lo expone a ese tercero. Cuidado con documentos de clientes o de personas reales.

## Errores frecuentes

- **`401 Unauthorized`** → falta la cabecera `apikey` o la clave es incorrecta. Comprueba que la copiaste completa.
- **Límite de llamadas alcanzado** → has agotado la cuota diaria. Espera al día siguiente o revisa tu plan.
- **Hash sin resultados** → el servicio no tiene informes de ese hash. No es una garantía de que el fichero esté limpio.
- **Hash rechazado** → el formato no coincide con el algoritmo. Un SHA-256 tiene 64 caracteres hexadecimales.

## Alternativas

VirusTotal es la opción más conocida para comparar muchos motores y tiene documentación amplia. Para ficheros que no puedes compartir con ningún servicio externo, lo más seguro es un análisis en un entorno aislado de tu propio equipo.
