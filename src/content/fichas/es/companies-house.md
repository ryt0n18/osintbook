---
titulo: "Companies House"
descripcion: "Registro mercantil oficial del Reino Unido: empresas, estado, domicilio, administradores y documentos, gratis y sin cuenta."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Companies House es el registro oficial de empresas del Reino Unido. Lo publica el Gobierno británico, y en él se
inscriben las sociedades (limitadas, anónimas y otras figuras) con sus datos y sus cuentas anuales.

En una investigación sirve para:

- Confirmar que una empresa británica existe, cuándo se constituyó y si sigue activa o está disuelta.
- Identificar a sus **administradores** actuales y anteriores, y a las personas inhabilitadas para dirigir empresas.
- Revisar sus **documentos** presentados, como cuentas, cambios de domicilio o de administradores.
- Seguir cambios de una empresa concreta con alertas por correo, para lo que hace falta crear una cuenta.

Companies House no comprueba la exactitud de lo que presentan las empresas. Lo que ves es lo que ellas han
declarado.

## Instalación

No hay nada que instalar. Entra en el [servicio de búsqueda](https://find-and-update.company-information.service.gov.uk/),
escribe el nombre o el número de la empresa y elige la pestaña de empresas o de administradores.

Si necesitas consultas automáticas, existe una API oficial. Para usarla hay que registrar una aplicación y obtener
una clave, según la documentación de la propia web de desarrolladores.

## Ejemplo práctico

Un proveedor te ofrece un contrato y dice ser «Tesco PLC». Quieres comprobar que la empresa existe y que el
nombre es el del registro. Buscas «tesco plc» en el servicio. Resultado (de la búsqueda real, 12 de diciembre de 2026):

```text
TESCO PLC
Matching previous names: TESCO STORES (HOLDINGS) PUBLIC LIMITED COMPANY
00445790 - Incorporated on 27 November 1947
```

Con esos datos:

1. Compara el **número de la empresa** (00445790) con el que figura en el contrato. Si no coincide, sospecha.
2. Mira el **estado**: una empresa disuelta no debería firmar contratos nuevos.
3. Abre la lista de **administradores** y comprueba si el firmante aparece en ella.
4. Revisa los **documentos** presentados si necesitas ver las cuentas.

Tesco es una empresa cotizada y grande: la usamos porque es un ejemplo público, no para ninguna investigación sobre ella.

## Requisitos y limitaciones

- La búsqueda y la consulta de empresas son gratuitas y no piden cuenta. Seguir empresas sí.
- Los documentos anteriores a 2003 que hay que escanear tienen coste por unidad, según la guía oficial.
- Los datos de los administradores pueden incluir solo el mes y el año de nacimiento.
- El registro se actualiza con lo que las empresas presentan. Puede haber errores o retrasos, y los documentos
  pendientes no aparecen hasta que se procesan.

## Errores frecuentes

- **Demasiados resultados con el mismo nombre** → busca por número de empresa, que es único.
- **La empresa aparece como disuelta** → es normal en empresas antiguas. Sus registros se conservan, pero ya no
  puede operar como sociedad activa.
- **Un documento no aparece** → puede estar pendiente de procesar. Espera unos días y vuelve a consultar.
- **Un nombre anterior no te lleva a la empresa** → usa la búsqueda de nombres anteriores y disueltos.

## Alternativas

OpenCorporates reúne registros mercantiles de muchos países en un solo buscador, y es útil cuando la empresa
no es británica. Para empresas de Estados Unidos, los documentos de la SEC (EDGAR) cubren solo a las cotizadas.
