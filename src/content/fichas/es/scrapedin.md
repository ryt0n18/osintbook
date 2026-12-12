---
titulo: "ScrapedIn"
descripcion: "Script que extrae de LinkedIn la lista de empleados visibles de una empresa. Úsalo para medir qué información de tu organización queda expuesta."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

ScrapedIn es un script de Python que, dado el nombre de una empresa, busca en LinkedIn a sus empleados visibles y guarda
para cada uno el nombre, el cargo, la ubicación, el sector y los enlaces a su perfil y a su foto. El resultado se
exporta a un archivo XLSX con dos hojas: `dataset`, con los datos en bruto, y `report`, con una vista que incluye las fotos.

Su README lo presenta como herramienta de reconocimiento para equipos *red team* e ingeniería social, es decir, para
simular ataques. Aquí solo tiene sentido en la versión defensiva: comprobar qué ve un atacante de tu organización
(cuántos empleados aparecen, qué cargos son sensibles, qué perfiles muestran demasiado) para reducir esa exposición.

Es una herramienta de riesgo alto. Recopila datos personales de muchas personas de una vez, y su propio README reconoce
que infringe las condiciones de uso de LinkedIn. Quien la usa asume el riesgo de bloqueo de su cuenta.

## Instalación

El README indica estos comandos para Linux (Debian o Ubuntu):

```bash
sudo apt-get install python3-pip -y
sudo pip install -r requirements.txt
```

Después exporta las credenciales de LinkedIn como variables de entorno y ejecuta el script:

```bash
export LI_USERNAME=usuario
export LI_PASSWORD=contraseña
python3 ScrapedIn.py
```

Usa una cuenta de prueba, no la tuya personal. Ojo: en Python 3.14 la instalación falla. El `requirements.txt` fija
versiones pensadas para Python 2 (por ejemplo `futures==3.2.0`) y pip no las encuentra. Si te pasa, prueba con una
versión anterior de Python 3 dentro de un entorno virtual.

## Ejemplo práctico

Caso: una auditoría de exposición para la empresa `ejemplo.test`, un dominio ficticio. Quieres saber qué puede
averiguar un atacante a partir de los empleados visibles en LinkedIn.

1. Busca la empresa en LinkedIn. La herramienta necesita su identificador numérico, que obtiene a partir del nombre.
2. Ejecuta el script con la cuenta de prueba y espera a que termine el proceso de búsqueda.
3. Abre el XLSX. La hoja `dataset` tiene nombre, apellido, ocupación, ubicación, industria y enlaces; la hoja `report`
   muestra la foto y el enlace de cada persona.
4. Cuenta cuántos perfiles corresponden a cargos sensibles (administración de sistemas, finanzas, recepción) y mira
   qué datos muestra cada uno.
5. Con eso, propón medidas: revisar la visibilidad de los perfiles, formar al personal frente al *phishing* y no
   publicar organigramas completos.

No hay salida de ejemplo: los pasos describen el procedimiento y no se ha ejecutado contra LinkedIn.

## Requisitos y limitaciones

- Necesita una cuenta de LinkedIn. El README indica que el uso va por cuenta y riesgo de quien lo ejecuta.
- Solo busca por empresa. No sirve para localizar a una persona concreta.
- Requiere Python 3 y pip. Las dependencias son versiones antiguas (ver instalación).
- El repositorio no declara ninguna licencia. El código es público, pero eso no da permiso para reutilizarlo.
- El último cambio del repositorio es de abril de 2024. Si LinkedIn ha cambiado sus páginas, el script puede dejar de funcionar.

## Errores frecuentes

- **`Could not find a version that satisfies the requirement futures==3.2.0`**: los requisitos son de Python 2. Usa un
  entorno virtual con una versión de Python 3 más antigua o instala solo las librerías que el script usa.
- **La cuenta aparece restringida o pide verificación**: LinkedIn ha detectado la actividad automática. Deja de usar esa cuenta.
- **El script no devuelve resultados**: comprueba que las variables `LI_USERNAME` y `LI_PASSWORD` están definidas en la misma terminal desde la que lo ejecutas.

## Alternativas

Si lo que quieres es revisar qué correos o subdominios de tu dominio están a la vista, theHarvester recoge esa
información de fuentes públicas y es menos invasiva. Si partes de un nombre de usuario concreto, Maigret comprueba
en qué webs aparece. ScrapedIn es más directa para medir la exposición de personal, pero también la más intrusiva:
empieza siempre por las alternativas.
