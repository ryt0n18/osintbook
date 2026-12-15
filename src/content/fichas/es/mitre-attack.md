---
titulo: "MITRE ATT&CK"
descripcion: "Base de conocimiento pública de MITRE con las tácticas y técnicas que usan los atacantes, y cómo consultarla durante una investigación."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

ATT&CK es una base de conocimiento pública, mantenida por MITRE, que describe **cómo actúan los atacantes**. Se organiza en **tácticas** (el objetivo: conseguir acceso inicial, mantener la presencia, moverse por la red…) y **técnicas** (el método concreto para lograrlo). Cada técnica tiene un identificador, como `T1566`, y algunas tienen **subtécnicas**, como `T1566.001`.

No es un buscador de personas ni de sistemas. Es un vocabulario común: si un informe dice «phishing con adjunto», ATT&CK permite situarlo exactamente y ver qué otras variantes existen.

En inteligencia de amenazas sirve para ordenar lo que observas y para comparar campañas entre sí. También describe grupos de atacantes, pero identificar técnicas no demuestra quién está detrás de un incidente: la atribución necesita más pruebas.

## Instalación

La web no necesita instalación: se consulta en `https://attack.mitre.org`.

Para trabajar con los datos de forma automática, MITRE publica el contenido en formato STIX (JSON) en el repositorio `attack-stix-data`. Para visualizar coberturas, el proyecto ofrece **ATT&CK Navigator**, una aplicación web que se usa en el navegador. Ninguna de estas rutas la hemos probado en esta ficha.

## Ejemplo práctico

Imagina que tu equipo recibe un correo con un enlace a una factura falsa y quieres documentar la técnica. Abre `https://attack.mitre.org/techniques/T1566/`: la página describe el phishing y lista sus cuatro subtécnicas.

Puedes comprobar la lista desde la terminal:

```bash
curl -s "https://attack.mitre.org/techniques/T1566/" | grep -o 'T1566\.00[0-9]' | sort -u
```

Salida de la prueba:

```text
T1566.001
T1566.002
T1566.003
T1566.004
```

Según la subtécnica, el phishing puede llegar como adjunto (`T1566.001`), como enlace (`T1566.002`), por un servicio de mensajería (`T1566.003`) o por voz (`T1566.004`). Anota el identificador en tu informe: así cualquier lector sabe a qué te refieres.

## Requisitos y limitaciones

- Solo necesitas un navegador. El sitio está en inglés.
- Las técnicas cambian entre versiones de la base. En un informe, indica la versión que usaste.
- ATT&CK describe comportamientos observados. No dice si un caso concreto es de un grupo determinado.
- Para automatizar, hace falta saber manejar JSON o STIX.

## Errores frecuentes

- **No encuentras una técnica** → usa el identificador con mayúsculas y, en subtécnicas, con punto: `T1566.001`, no `T1566-001`.
- **Confundes táctica y técnica** → la táctica es el objetivo (por ejemplo, «acceso inicial») y la técnica es el método.
- **Citas una técnica sin versión** → la misma técnica puede tener otro nombre o descripción en una versión posterior. Anota la fecha y la versión de consulta.

## Alternativas

ATT&CK no compite con las herramientas de búsqueda: las complementa. Si necesitas guardar eventos y etiquetarlos con técnicas, MISP admite galaxias y taxonomías de ATT&CK. Si lo que quieres es visualizar cobertura o planificar ejercicios, la aplicación ATT&CK Navigator es el complemento natural.
