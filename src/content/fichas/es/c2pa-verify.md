---
titulo: "C2PA Verify"
descripcion: "Comprueba si una imagen o vídeo lleva credenciales de contenido C2PA: quién lo creó, con qué herramienta y si se editó. Gratis, en la web o en la terminal."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

C2PA es un estándar para adjuntar a un archivo un registro firmado de su origen y de sus ediciones, que se conoce como
**credenciales de contenido**. Si una cámara, un programa de edición o un servicio lo firma, el archivo lleva dentro
quién lo creó, con qué herramienta y qué cambios sufrió.

El verificador web de la Content Authenticity Initiative comprueba esas firmas. Para trabajar desde la terminal existe
**c2patool**, una herramienta de código abierto del mismo proyecto que lee y añade estos registros.

En una investigación sirve para:

- Saber si una imagen declara un **origen concreto** (una cámara, un programa de edición) y si ese registro está firmado.
- Ver si una foto ha pasado por una herramienta de edición que anote los cambios.
- Documentar un archivo con sus credenciales antes de compartirlo como prueba.

Ojo con lo que demuestra. Que haya credenciales no garantiza que la escena sea real, solo indica quién firmó el archivo.
Y que no las haya no prueba nada: pueden perderse al volver a guardar o subir la imagen.

## Instalación

**En el navegador**: entra en [contentauthenticity.org/verify](https://www.contentauthenticity.org/verify) y sube el
archivo. Antes de subir material sensible, revisa en la propia página qué pasa con el archivo.

**En la terminal**:

- macOS: con Homebrew, `brew install c2patool`. Así lo indica el repositorio en su apartado de instalación.
- Linux y Windows: descarga el ejecutable precompilado de la [página de versiones](https://github.com/contentauth/c2patool/releases)
  y colócalo en tu `PATH`. Si el sistema lo bloquea, dale permiso de ejecución.

Comprueba la instalación con `c2patool -V`.

## Ejemplo práctico

Tienes un archivo y quieres saber si lleva credenciales. Estos son los comandos y las salidas reales de la versión 0.29.1
para Linux x86_64, usando los archivos de muestra del propio repositorio:

```bash
c2patool -V
c2patool image.jpg
```

```text
c2patool 0.29.1
Error: No claim found
```

`image.jpg` es un archivo de muestra sin credenciales; `C.jpg`, otro archivo del repositorio, sí lleva un registro. Esta es una parte resumida de la salida de `c2patool C.jpg`:

```text
{
  "active_manifest": "contentauth:urn:uuid:5a08e472-974c-422e-b38a-d6c7326481a5",
  "claim_generator": "make_test_images/0.12.0 c2pa-rs/0.12.0",
  "signature_info": {
    "alg": "Ps256",
    "common_name": "C2PA Signer",
    "issuer": "C2PA Test Signing Cert"
  }
}
```

- `claim_generator` indica la herramienta que generó el registro.
- `signature_info` muestra quién firmó y con qué algoritmo. Aquí el emisor es un certificado de prueba, así que no
  identifica a nadie real: en un caso real, fíjate en el emisor y en si es de confianza.
- `No claim found` significa que el archivo no tiene credenciales. No indica que la imagen esté manipulada.

## Requisitos y limitaciones

- Es gratis. c2patool tiene licencia Apache-2.0.
- Solo lee los formatos que admite la biblioteca del proyecto; la lista está en el repositorio.
- Una captura de pantalla de una imagen firmada no conserva las credenciales. Busca siempre el archivo original.
- Verificar una firma no equivale a confiar en quien la emitió. Para eso hay que mirar el emisor.

## Errores frecuentes

- **`No claim found`** → el archivo no tiene credenciales. Es un resultado normal, no una prueba de manipulación.
- **El sistema bloquea el ejecutable en macOS** → sigue las instrucciones de la documentación de Apple para abrir apps
  no verificadas, como indica el repositorio.
- **`c2patool` no se encuentra en la terminal** → comprueba que el ejecutable está en una carpeta incluida en tu `PATH`.

## Alternativas

ExifTool lee los metadatos clásicos (cámara, fecha, GPS) de muchos formatos. Para comprobar la firma C2PA, usa c2patool
o el verificador web: uno muestra lo que el archivo declara y el otro comprueba si esa declaración está firmada.
