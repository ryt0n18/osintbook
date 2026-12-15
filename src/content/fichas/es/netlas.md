---
titulo: "Netlas"
descripcion: "Buscador de internet con servicios, certificados y WHOIS de IP y dominios, para ver qué expone tu organización. Requiere cuenta y clave de API."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Netlas es un buscador de datos de internet: escanea direcciones IP y las guarda con los servicios que responden en cada
puerto, los certificados TLS, los registros DNS y los datos WHOIS de dominios e IP. Con eso puedes buscar, por ejemplo,
todos los servidores que usan una versión concreta de software o todos los certificados que mencionan un nombre.

Su uso defensivo es el de un inventario de exposición: comprobar que tu organización no tiene servicios visibles que no
deberían estar ahí, o que sus certificados y dominios están bien controlados. Se parece a Shodan en la idea, con su propio
índice y su propio lenguaje de consultas.

Es un servicio con cuenta. El plan gratuito permite un número limitado de peticiones al día, y los planes de pago amplían
ese límite.

## Instalación

Para usar la web solo necesitas una cuenta en [netlas.io](https://netlas.io/) (ese registro lo haces tú) y la clave de API
que aparece en tu perfil. Si prefieres la terminal, el paquete oficial se instala con Python:

```bash
pip install netlas
```

Después guarda tu clave con `netlas savekey` (la clave es tuya y no debe compartirse). Los pasos y los comandos están en
la documentación oficial del repositorio del SDK.

## Ejemplo práctico

Caso: quieres ver qué servicios visibles tiene un dominio de tu organización. Usamos `example.com`, reservado para ejemplos.
Con la CLI, buscar los subdominios de un dominio tendría esta forma (sintaxis de la documentación del SDK):

```bash
netlas search --datatype domain "domain:*.example.com"
```

1. Entra en la web con tu cuenta y busca el dominio en la sección de WHOIS de dominios o de DNS.
2. Revisa los registros DNS y los certificados asociados. Un certificado que menciona nombres que no reconoces merece
   revisión.
3. Si el dominio apunta a IP propias, busca esas IP y mira qué puertos y servicios responden.

El servicio exige cuenta y clave para responder, así que aquí no se muestra una salida; estos son los pasos.

## Requisitos y limitaciones

- Cuenta y clave de API. El plan gratuito tiene un límite diario de peticiones.
- Los datos son una foto del momento en que se escanearon; un servicio que acaba de cerrarse puede seguir apareciendo.
- Solo debes consultar activos propios o aquellos para los que tienes permiso de revisión.
- La CLI usa Python, así que necesitas un entorno de Python compatible con el SDK.

## Errores frecuentes

- **La CLI no responde a ninguna consulta** → revisa que guardaste la clave con `netlas savekey` o pásala con la opción `-a`.
- **Se agota el límite diario** → espera al día siguiente o revisa tu plan. Prepara las consultas antes de lanzarlas.
- **`pip` no encuentra el paquete** → actualiza `pip` o usa un entorno virtual con una versión de Python reciente.

## Alternativas

Shodan es el buscador más conocido de servicios expuestos y el punto de comparación habitual. Criminal IP aporta valoraciones
de riesgo sobre IP y dominios. Para recorrer dominios y subdominios desde una zona DNS, DNSRecon es más directa.
