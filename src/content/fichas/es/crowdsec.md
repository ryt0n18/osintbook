---
titulo: "CrowdSec"
descripcion: "Motor de código abierto que lee los registros de tu servidor, detecta comportamientos hostiles y puede bloquearlos. Una herramienta de defensa."
actualizada: 2026-12-15
---

## Qué es y para qué sirve

CrowdSec es un sistema de código abierto para defender servidores. Su motor, el Security Engine, lee los
registros (logs) del sistema y de servicios como SSH o un servidor web, y detecta patrones de comportamiento
hostil: intentos repetidos de entrar con contraseñas, escaneos de rutas o peticiones sospechosas.

Desde el punto de vista de la inteligencia de amenazas, aporta una lista compartida de direcciones IP
reportadas por otros usuarios. Puedes consultarla o usarla para bloquear direcciones conocidas. Su uso es
defensivo: protege tus propios sistemas. No sirve para investigar personas.

## Instalación

En Linux, el proyecto publica paquetes para Debian, Ubuntu, RHEL y derivados. Antes de instalar hay que añadir
el repositorio de paquetes, un paso que la documentación oficial explica para cada distribución. Después, en
Debian o Ubuntu:

```bash
sudo apt install crowdsec
```

La guía de instalación oficial de Linux, con el repositorio y los pasos de cada distribución, está en
[docs.crowdsec.net](https://docs.crowdsec.net/u/getting_started/installation/linux). CrowdSec también tiene
instalación para Windows, macOS, Docker y otras plataformas, que se documentan en la misma web.

Para que el motor bloquee tráfico, hace falta además un componente de remediación, llamado bouncer, que
aplica las decisiones en el firewall. El paquete `crowdsec-firewall-bouncer-iptables` es el habitual en
Debian y Ubuntu.

## Ejemplo práctico

Imagina un servidor que recibe intentos de acceso por SSH desde la dirección `203.0.113.7`, una IP reservada
para documentación. Tras varios fallos seguidos, el motor registra una alerta y, si tienes un bouncer activo,
bloquea esa dirección durante un tiempo.

Para ver las alertas y las decisiones, se usa la herramienta de línea de comandos `cscli`, que viene con el
motor. Cada comando y su salida están en la documentación oficial, que cambia entre versiones.

## Requisitos y limitaciones

- Permisos de administrador en el servidor, y acceso a sus registros.
- Requiere configuración: sin escenarios y colecciones adecuados, no detecta nada útil.
- Está pensado para proteger servidores propios. Usarlo para atacar o inspeccionar sistemas ajenos va contra
  su propósito y contra la ética de OsintBook.
- La lista compartida depende de lo que reportan los usuarios. Puede haber falsos positivos, por eso conviene
  revisar las decisiones antes de bloquear a alguien que no sea una amenaza.

## Errores frecuentes

- **El paquete no se encuentra.** Falta añadir el repositorio oficial de CrowdSec. Sigue los pasos de la
  guía de tu distribución.
- **El motor corre pero no bloquea nada.** Comprueba que hay un bouncer instalado y registrado.
- **Se bloquea a un usuario legítimo.** Revisa la decisión con `cscli` y elimínala si es un falso positivo.

## Alternativas

Si lo que buscas es un cortafuegos sencillo para un único servicio, fail2ban es una alternativa clásica con
menos piezas. CrowdSec ofrece además la lista compartida y componentes para muchos servicios.
