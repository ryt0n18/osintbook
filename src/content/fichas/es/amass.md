---
titulo: "OWASP Amass"
descripcion: "Descubre subdominios y redes de una organización combinando fuentes públicas (pasivo) y, si lo autorizas, consultas directas (activo)."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

OWASP Amass es una herramienta de línea de comandos para mapear la **superficie de ataque** de una organización: sus subdominios, las direcciones IP y las redes (ASN) que usa. Reúne datos de decenas de fuentes, como certificados, bases de DNS históricas y APIs de buscadores de infraestructura, y los cruza para mostrar qué pertenece a un mismo dueño.

Tiene dos modos. El **pasivo** solo consulta fuentes de terceros y no toca los servidores del objetivo. El **activo** hace consultas directas: intentos de transferencia de zona DNS y captura de nombres de certificados. Este segundo modo sí envía tráfico al objetivo, así que solo debe usarse sobre dominios propios o con permiso.

Es un proyecto de OWASP con licencia Apache 2.0.

## Instalación

En Linux y macOS, con Homebrew:

```bash
brew tap owasp-amass/amass
brew install amass
```

Con Docker, la imagen oficial:

```bash
docker pull caffix/amass
```

En Windows, el repositorio publica ejecutables en su página de releases. La guía de instalación del proyecto también describe instalarla con Go, pero usa una ruta de módulo de la versión 4, mientras que la versión publicada actualmente es la 5.1.3; conviene seguir los comandos de Homebrew o los binarios.

Para la prueba de esta ficha usamos el binario oficial de la release 5.1.3 para Linux, comprobando su suma SHA-256 con la que publica el proyecto.

## Ejemplo práctico

Queremos buscar subdominios de `example.com`, un dominio reservado para documentación, usando solo fuentes pasivas. Guardamos la base de datos en una carpeta propia, para no llenar tu directorio personal:

```bash
amass enum -passive -d example.com -dir ./amass-datos -nocolor -timeout 2
```

Resultado de la prueba (Amass 5.1.3, Linux, 12 de diciembre de 2026): el programa consultó las 426 fuentes configuradas, tardó los 2 minutos de límite y **no devolvió ningún nombre** de subdominio. La salida solo muestra el ámbito de la sesión:

```
Session Scope
FQDN:
example.com
```

La comparación con otra herramienta de la misma familia es útil: Subfinder devolvió unos 25 000 nombres bajo ese mismo dominio en la prueba de su ficha. Las diferencias vienen de qué fuentes usa cada una y de cómo filtra, así que un resultado vacío o muy largo no dice nada por sí solo: hay que contrastar.

Para pasar al modo activo, añade `-active`. Hazlo solo sobre dominios que administres o con autorización por escrito.

## Requisitos y limitaciones

- Muchas fuentes piden claves de API para dar resultados completos. Sin ellas, la cobertura es menor.
- El resultado pasivo es una estimación: un nombre puede estar obsoleto, y uno que no aparece puede existir.
- El modo activo toca al objetivo y deja huella en sus registros; no lo uses sobre terceros sin permiso.
- La ejecución completa puede tardar mucho. El parámetro `-timeout` acota los minutos de ejecución.

## Errores frecuentes

- **No aparece ningún subdominio** → es habitual en dominios pequeños o con pocas fuentes públicas. Prueba más fuentes, o compara con otra herramienta antes de sacar conclusiones.
- **La ejecución se queda en un porcentaje sin avanzar** → las fuentes tardan. Usa `-timeout` para acotar el tiempo.
- **`amass: command not found` tras instalarla con Homebrew** → revisa que Homebrew esté en el `PATH` y abre una terminal nueva.

## Alternativas

Subfinder es más ligera y solo pasiva; útil como segunda fuente para contrastar. Para ver los certificados emitidos para un dominio, crt.sh es un complemento directo. DNSDumpster muestra registros DNS de un dominio de forma visual.
