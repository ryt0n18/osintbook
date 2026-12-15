---
titulo: "MobSF"
descripcion: "Plataforma de código abierto que analiza apps Android, iOS y Windows y genera un informe de seguridad: permisos, componentes expuestos y rastreadores."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

MobSF (Mobile Security Framework) es una plataforma para **analizar la seguridad de aplicaciones móviles**. Le subes una app (por ejemplo un APK de Android o un IPA de iOS) y te devuelve un informe: permisos, componentes que la app deja abiertos a otras apps, configuración de red, certificado de firma, direcciones y dominios que aparecen en el código y rastreadores incluidos.

Tiene análisis **estático** (lee la app sin ejecutarla) y **dinámico** (la ejecuta en un emulador o dispositivo y observa lo que hace). Se maneja desde una web local y también por una API REST, así que se puede meter en una CI.

Úsalo para:

- Revisar una app propia antes de publicarla.
- Valorar qué datos recoge y a dónde los envía una app que vas a recomendar o a instalar.
- Analizar una muestra sospechosa en un entorno aislado.

## Instalación

La vía que da la documentación oficial es **Docker** (comandos en el YAML). Después abre `http://localhost:8000`; el usuario y la contraseña iniciales son los que indica el README del proyecto.

También se puede instalar con `pip` desde PyPI (paquete `mobsf`, versión 4.7.1, requiere Python 3.12 o superior) y Java instalado, como en el ejemplo de abajo. El análisis dinámico requiere además un emulador o dispositivo Android preparado; sigue la documentación oficial.

## Ejemplo práctico

Caso: quieres un informe rápido de una app antes de recomendarla. Probado con MobSF 4.7.1 instalado con `pip` en un entorno virtual, Linux, y el APK oficial de F-Droid (código abierto).

1. Arranca el servidor en local, escuchando solo en tu equipo:

   ```bash
   export JAVA_HOME=/ruta/a/tu/java
   mobsf 127.0.0.1:8000
   ```

2. Sube el APK. Puedes hacerlo con el botón de la web o por la API; la clave de la API está en la página «API Docs» de la interfaz:

   ```bash
   curl -F "file=@fdroid.apk" -H "Authorization: TU_CLAVE_API" http://127.0.0.1:8000/api/v1/upload
   ```

   Devuelve un `hash` de la app.
3. Lanza el análisis con ese hash:

   ```bash
   curl -X POST --data "hash=HASH_DEVUELTO" -H "Authorization: TU_CLAVE_API" http://127.0.0.1:8000/api/v1/scan
   ```

4. Tarda un par de minutos. El resultado identifica la app (`F-Droid`, paquete `org.fdroid.fdroid`, versión 2.0.3, SDK mínimo 24), le da una puntuación de seguridad de 36 sobre 100 y clasifica los hallazgos: 5 de gravedad alta, 21 avisos, 2 informativos y 2 correctos. Entre los de gravedad alta, la configuración de red permite tráfico sin cifrar y confía en certificados instalados por el usuario.
5. El informe completo también lista 31 permisos, 34 URL y 32 dominios que aparecen en la app. Revisa los hallazgos uno a uno: una puntuación baja no significa que la app sea maliciosa.

## Requisitos y limitaciones

- Necesita Docker, o Python 3.12 o superior y Java; es una instalación pesada.
- La primera ejecución descarga herramientas (por ejemplo JADX) y crea una carpeta `.MobSF` en tu carpeta personal con la base de datos y las subidas.
- El análisis dinámico exige un entorno de pruebas preparado, preferiblemente aislado.
- Es una ayuda automática: genera falsos positivos y no sustituye a una revisión manual.
- Analiza solo apps que tengas derecho a analizar.

## Errores frecuentes

- **`JDK 8+ is not available` al arrancar** → instala Java y define `JAVA_HOME` o `JAVA_DIRECTORY` en `~/.MobSF/config.py`.
- **`Address already in use`** → otro programa usa ese puerto. Arranca MobSF en otro, por ejemplo `mobsf 127.0.0.1:18765`.
- **La API responde con error de autorización** → falta la cabecera `Authorization` con la clave de API.
- **Una app grande tarda mucho** → es normal; el análisis estático de un APK de tamaño medio llevó un par de minutos.

## Alternativas

Si solo quieres leer el código de una app Android sin informe, JADX es más ligero y es lo que MobSF usa por debajo. Para buscar secretos olvidados en repositorios de código, mira Gitleaks.
