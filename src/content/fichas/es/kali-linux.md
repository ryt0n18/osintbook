---
titulo: "Kali Linux"
descripcion: "Distribución Linux basada en Debian con cientos de herramientas de seguridad. Para aprender y practicar en tus propios equipos y laboratorios."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Kali Linux es un sistema operativo basado en Debian, de código abierto y gratuito, pensado para auditorías y
pruebas de seguridad. Trae preinstalados cientos de herramientas de análisis, de reconocimiento y de forense.
Muchas de ellas se usan también en OSINT, como las que enumeran dominios o recogen información pública.

En una investigación sirve como entorno de trabajo: tienes las herramientas listas, aisladas del equipo que usas
en tu día a día. Es la base habitual para aprender seguridad en un laboratorio. Su uso está pensado para sistemas
propios o con permiso explícito; investigar o atacar equipos ajenos sin autorización es ilegal en muchos países.

## Instalación

Kali se puede instalar de varias formas. Las más prácticas para empezar son:

- **Contenedor Docker**, si ya tienes Docker. Es la opción más rápida y no toca tu sistema. Los comandos están abajo.
- **Imagen de máquina virtual** (VirtualBox o VMware) o **instalador ISO** para un equipo propio. Las descargas, con sus
  sumas de comprobación, están en la página oficial de descargas.
- **WSL** en Windows, desde la tienda de Microsoft.

Con Docker, descarga la imagen y arranca un contenedor:

```bash
docker pull docker.io/kalilinux/kali-rolling
docker run --tty --interactive kalilinux/kali-rolling
```

Si aún no tienes Docker en Kali, la documentación oficial explica cómo instalarlo (aparece en los tutoriales de esta ficha).

## Ejemplo práctico

Queremos tener un entorno con herramientas de OSINT para practicar con datos de ejemplo, sin instalar nada en el equipo principal.

1. Descarga la imagen `kalilinux/kali-rolling` y arranca el contenedor con el comando de arriba.
2. Dentro del contenedor, actualiza los paquetes con `apt update` antes de instalar nada.
3. Practica con dominios reservados, como `example.com`, y con rangos de IP de documentación, como `192.0.2.0/24`.
4. Sal del contenedor con `exit`. Al cerrarlo, los cambios desaparecen salvo que los guardes.

No pruebes herramientas de escaneo contra redes o dominios que no sean tuyos o de un laboratorio autorizado.

## Requisitos y limitaciones

- Necesitas conocimientos básicos de Linux y de la terminal. Para empezar sin ellos, conviene otra herramienta.
- Como distribución completa, ocupa mucho espacio y tiene muchas herramientas que no necesitas en OSINT.
- En un contenedor Docker no funcionan los servicios de systemd, como `systemctl`.
- Kali no es un sistema para ocultar tu identidad: para eso está Tails.

## Errores frecuentes

- **`docker run` no encuentra la imagen** → ejecuta primero `docker pull` y revisa que tienes conexión.
- **`docker` no existe en Kali** → instala el paquete `docker.io`, no el paquete `docker` de Debian, siguiendo la guía oficial.
- **Un servicio no arranca en la distribución completa** → Kali desactiva por defecto los servicios de red. Actívalo solo si lo necesitas.

## Alternativas

Para OSINT y navegación, muchas herramientas funcionan igual en tu sistema habitual, sin una distribución dedicada.
Si lo que buscas es privacidad y no herramientas de análisis, Tails es mejor elección.
