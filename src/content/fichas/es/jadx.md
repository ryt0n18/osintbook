---
titulo: "JADX"
descripcion: "Descompilador de apps Android: convierte un APK en código Java legible y decodifica su manifiesto y recursos. Con versión de terminal y gráfica."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

JADX es un **descompilador** para Android. Una app se distribuye como un archivo APK, con el código ya compilado a un formato (*Dalvik*, archivos `.dex`) que las personas no pueden leer. JADX lo traduce de nuevo a código Java que sí se lee, y además decodifica el `AndroidManifest.xml` y los demás recursos de la app.

Viene en dos versiones: `jadx`, para la terminal, y `jadx-gui`, una ventana con resaltado de sintaxis, búsqueda de texto, salto a la definición y búsqueda de usos.

En una investigación sirve para:

- Ver **qué permisos pide** una app y qué componentes expone, leyendo el manifiesto.
- Encontrar las **direcciones y dominios** a los que se conecta, buscando en el código.
- Revisar una app tuya o de tu organización para ver qué datos sensibles lleva dentro (claves, URL internas).
- Estudiar una app sospechosa que ya tengas, sin ejecutarla.

Acepta APK, AAB, DEX, JAR y otros formatos. Hay que tener claro que **no siempre descompila el 100 %**: algunos métodos salen con errores o como código sin reconstruir.

## Instalación

JADX necesita **Java 11 o superior de 64 bits** (el paquete para Windows «with-jre» ya lo incluye).

- **Linux**: con el gestor de paquetes (Arch) o con Flatpak, con los comandos del YAML, o descargando el `.zip` de la página de versiones.
- **macOS**: con Homebrew, o con el `.dmg` de la página de versiones.
- **Windows**: descarga el `.zip` o el `.msi` de la página de versiones.

Con el `.zip`, descomprime y ejecuta lo que hay en la carpeta `bin`: `jadx` (terminal) o `jadx-gui` (ventana).

## Ejemplo práctico

Caso: quieres saber qué pide y qué incluye una app antes de instalarla. Lo probamos con el APK oficial de F-Droid (un proyecto de código abierto) con JADX 1.5.7 en Linux.

1. Descompila a una carpeta:

   ```bash
   jadx -d salida fdroid.apk
   ```

2. Tarda un rato. Procesó 8805 clases y terminó con el aviso `finished with errors, count: 145`, algo normal: son métodos que no pudo reconstruir.
3. Abre `salida/resources/AndroidManifest.xml`. Verás datos como:

   ```xml
   android:versionName="2.0.3"
   package="org.fdroid.fdroid"
   <uses-sdk android:minSdkVersion="24" android:targetSdkVersion="37"/>
   ```

   y debajo la lista de permisos (`uses-permission`) que pide la app.
4. El código Java está en `salida/sources/`. Busca ahí con `grep -r "https://" salida/sources` para listar las direcciones web que aparecen en el código.
5. Si prefieres ver todo en pantalla, abre el mismo archivo con `jadx-gui fdroid.apk` y usa la búsqueda de texto completo.

## Requisitos y limitaciones

- Necesita Java instalado (salvo el paquete con JRE para Windows).
- Las apps «ofuscadas» renombran clases y métodos con letras sueltas. La opción `--deobf` ayuda a ponerles nombres más legibles, pero no recupera los originales.
- Una app grande puede tardar y consumir bastante memoria.
- Solo hace análisis estático: no ejecuta la app.
- Si la app es de otra persona o empresa, comprueba que tienes derecho a analizarla.

## Errores frecuentes

- **`java: command not found` o JADX no arranca** → instala Java 11 o superior y comprueba con `java -version`.
- **«finished with errors» al final** → es normal en apps grandes. Mira el apartado de problemas de descompilación en la wiki oficial; probar `--show-bad-code` deja ver el código inconsistente.
- **Nombres como `a.b.c` por todas partes** → la app está ofuscada. Prueba `--deobf`.
- **Se llena el disco** → una app grande genera miles de archivos. Si solo quieres los recursos, usa `-s` para omitir el código fuente.

## Alternativas

Si te interesa un informe automático de problemas de seguridad de la app y no solo leer su código, MobSF analiza el APK entero y genera un informe; por dentro usa JADX. JADX es mejor cuando quieres leer y buscar tú mismo.
