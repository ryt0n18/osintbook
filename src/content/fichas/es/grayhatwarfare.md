---
titulo: "GrayhatWarfare (Public Buckets)"
descripcion: "Buscador de archivos en depósitos de nube públicos. Sirve para comprobar si tus propios depósitos están expuestos, sin abrir datos ajenos."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

GrayhatWarfare, conocido como Public Buckets, es un **buscador de depósitos de almacenamiento en la nube** que están
configurados como públicos. Indexa depósitos de Amazon S3, Azure Blob Storage, Google Cloud Storage, DigitalOcean
Spaces y Alibaba Cloud. Busca por palabras clave, nombre de archivo, extensión o ruta, y devuelve nombres de archivo y
depósitos donde aparecen.

Su uso legítimo es **auditar tu propia organización**: buscar tu nombre, tu dominio o tus proyectos para comprobar si
hay archivos tuyos a la vista de cualquiera. Es la misma búsqueda que haría alguien con malas intenciones, así que
sabes lo que ve el mundo.

El riesgo lo tienen las personas y empresas cuyos datos aparecen. Un depósito público puede contener copias de
seguridad, bases de datos, claves o documentos internos que su responsable nunca quiso publicar. Por eso la ficha
se centra en tus depósitos. Si encuentras datos de otra organización, no los abras ni los descargues: repórtalo al
responsable y, si hace falta, a su equipo de seguridad.

## Instalación

No se instala. Entra en la web y usa el buscador. La web ofrece registro de cuenta y complementos de pago, pero esta
ficha describe solo el uso del buscador público.

## Ejemplo práctico

Eres responsable de sistemas de `empresa-ejemplo.test`, una empresa ficticia. Quieres saber si algún depósito tuyo
está expuesto:

1. Haz una lista de tus depósitos desde la consola del proveedor (AWS, Azure o Google Cloud).
2. Para cada uno, comprueba que el acceso público está bloqueado. En AWS, la opción *Block Public Access* del propio
   depósito; en Azure, el acceso anónimo desactivado.
3. Comprueba desde fuera, sin credenciales y solo sobre tus depósitos, si responde a peticiones anónimas. Con AWS CLI:
   `aws s3 ls s3://NOMBRE-DE-TU-DEPOSITO --no-sign-request`. Si devuelve la lista, el depósito es público.
4. En GrayhatWarfare, busca el nombre de tu organización de ejemplo, `empresa-ejemplo`, para ver si aparece algún
   depósito con ese nombre.
5. Si aparece uno público que no debería, quítale el acceso público, revisa qué contenía y valora si hay que rotar
   claves o avisar a quien corresponda. No descargues nada que no sea tuyo.

Esta ficha no muestra resultados reales: los nombres de depósitos y archivos de terceros no se reproducen aquí.

## Requisitos y limitaciones

- No hay que instalar nada, pero el uso básico tiene límites y la web ofrece funciones de pago.
- El índice no cubre todos los depósitos públicos. Que tu depósito no aparezca no demuestra que esté protegido:
  compruébalo siempre con el proveedor.
- La web muestra cuándo se actualizó el índice por última vez. Un dato de hace semanas puede no reflejar la situación
  actual.
- Buscar datos ajenos es una actividad sensible. Limítala a tu organización o a un encargo con autorización por escrito.

## Errores frecuentes

- **Tu depósito público no aparece** → el índice es parcial. Revisa la configuración directamente en el proveedor.
- **Aparece un depósito tuyo que debería ser privado** → bloquea el acceso público y revisa las políticas y las ACL del
  depósito. Quitar el acceso es lo que de verdad corrige el problema; el buscador solo refleja lo que hay publicado.
- **La web te pide cuenta o pago para una función** → para la auditoría de tus propios depósitos no hace falta: el
  propio proveedor de nube te da la información que necesitas.

## Alternativas

Cloud_enum busca depósitos a partir de nombres probables, con una herramienta de línea de comandos, en lugar de consultar
un índice ya hecho. Puede servir de complemento para revisar los nombres de tu propia organización.
