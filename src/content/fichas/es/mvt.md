---
titulo: "Mobile Verification Toolkit (MVT)"
descripcion: "Revisa copias de seguridad de iPhone y datos de Android en busca de rastros de spyware conocido. Libre, de terminal y pensada para análisis forense."
actualizada: 2026-12-05
---

## Qué es y para qué sirve

MVT es una herramienta de terminal que busca **indicios de spyware** en los datos de un teléfono. Compara lo que encuentra en una copia de seguridad con listas de indicadores de compromiso (IOC): dominios, procesos o archivos que se sabe que usan ciertos programas espía.

Usos habituales en una investigación:

- Revisar la copia de seguridad de un iPhone de alguien que sospecha que le han infectado.
- Contrastar un teléfono con los IOC publicados en un informe nuevo sobre una campaña.
- Sacar una línea temporal de eventos (registros, procesos, historial) para un análisis forense.

La creó el **Security Lab de Amnistía Internacional** en julio de 2021, durante la investigación sobre Pegasus, y hoy la mantienen Amnistía y otros colaboradores en el [repositorio oficial](https://github.com/mvt-project/mvt). El código es abierto, pero usa su propia licencia (MVT License 1.1), que añade una restricción: solo se puede usar con el consentimiento de la persona dueña del dispositivo. No necesita cuenta.

## Instalación

El método recomendado es instalarla con `pipx`, que mete cada programa de Python en su propio entorno aislado para que no choque con el resto del sistema. Antes necesitas **Python 3.11 o superior** y algunas bibliotecas del sistema (`sqlite3` y `libusb`). En Linux salen del gestor de paquetes; en macOS, de Homebrew.

Después de instalarla, cierra y abre la terminal para que `pipx ensurepath` añada la carpeta de programas al `PATH` (la lista de carpetas donde el sistema busca comandos). Comprueba que funciona con:

```bash
mvt version
```

Windows no tiene soporte oficial. Si lo usas, lo más práctico es trabajar desde WSL, el subsistema de Linux de Windows.

Antes del primer análisis conviene descargar los indicadores actualizados con `mvt download-iocs`. Así MVT los carga solo en cada revisión.

Esta ficha se probó con la versión 2026.11.30 en Ubuntu 26.04 (Python 3.14).

## Ejemplo práctico

Queremos saber si la copia de seguridad de un iPhone, hecha con el permiso de su dueña, contiene rastros de spyware conocido. La copia está en `~/respaldos/UDID` (UDID es el identificador del teléfono, que da nombre a la carpeta).

```bash
mvt download-iocs
mvt-ios check-backup --output ~/analisis/ ~/respaldos/UDID
```

Salida resumida (de la prueba con una copia de ejemplo casi vacía):

```text
INFO     [mvt.ios.cmd_check_backup] Loaded a total of 11494 unique indicators
INFO     [mvt.ios.cmd_check_backup] Checking iTunes backup located at: /home/usuario/respaldos/UDID
INFO     [mvt.ios.cmd_check_backup] Loaded 28 check-backup modules from 'mvt@2026.11.30'
INFO     [mvt.ios.modules.backup.backup_info] Running module BackupInfo...
WARNING  [mvt.ios.modules.backup.backup_info] This phone is running an outdated iOS version: 17.0 (latest is 27.2.1)
INFO     [mvt.ios.modules.backup.configuration_profiles] The ConfigurationProfiles module produced no detections!
INFO     [mvt.ios.modules.mixed.calendar] There might be no data to extract by module Calendar: unable to find the module's database file
```

Cómo leerlo:

- Cada módulo revisa una parte del teléfono (perfiles, Safari, SMS, WhatsApp…). **«produced no detections» significa que no hubo coincidencias** con los IOC cargados, no que el teléfono esté limpio al 100 %.
- Si hay coincidencias, salen resaltadas en la terminal y se guardan en archivos JSON con el sufijo `_detected` dentro de la carpeta de `--output`.
- Con `--iocs` (o `-i`) cargas un archivo STIX2 concreto, por ejemplo el de un informe reciente.
- Si la copia está cifrada, primero descífrala con `mvt-ios decrypt-backup`; la contraseña se puede pasar en la variable `MVT_IOS_BACKUP_PASSWORD` para que no quede en el historial.

## Requisitos y limitaciones

- Linux o macOS con Python 3.11 o superior. En Windows, solo vía WSL.
- Para iPhone trabaja sobre una copia de seguridad local (mejor cifrada, porque incluye más datos) o sobre una extracción completa del sistema de archivos.
- En Android hay muchas menos fuentes de datos. El análisis directo por ADB se retiró y ahora se recomienda recoger los datos con androidqf.
- **Solo detecta lo que está en los IOC**. Un spyware nuevo o sin indicadores públicos puede pasar sin aviso.
- Los resultados hay que interpretarlos con criterio: una coincidencia aislada puede ser un falso positivo.

## Errores frecuentes

- «does not appear to be an iTunes backup folder. Expected Manifest.db and Info.plist» → Le has pasado la carpeta equivocada. Apunta a la carpeta del UDID, que es la que contiene `Manifest.db` e `Info.plist`.
- «command not found» tras instalar → La carpeta de `pipx` no está en el `PATH`. Ejecuta `pipx ensurepath` y abre una terminal nueva.
- Error al instalar por la versión de Python → MVT pide Python 3.11 o superior. Revisa la tuya con `python3 --version`.
- El análisis no encuentra casi nada → Puede que la copia no esté cifrada y falten datos. Haz una copia cifrada y descífrala con `mvt-ios decrypt-backup` antes de revisarla.

## Alternativas

MVT es la opción de referencia cuando necesitas un análisis forense reproducible y basado en indicadores públicos, sobre todo en iPhone. Si prefieres no usar la terminal, hay apps comerciales como iVerify que hacen revisiones guiadas desde el propio móvil, aunque con menos control sobre el análisis. Para recoger datos de Android antes de analizarlos, androidqf es el complemento natural de MVT. Si el caso es grave (periodistas o activistas en riesgo), lo más seguro es pedir ayuda a una organización especializada, como el Security Lab de Amnistía o la línea de ayuda de Access Now, en lugar de fiarte solo de un análisis propio.
