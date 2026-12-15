---
titulo: "Domain Dossier"
descripcion: "Consulta web de WHOIS, DNS y traceroute de un dominio o IP (CentralOps.net). Sirve para revisar el registro y la configuración de tu dominio."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Domain Dossier es una página de CentralOps.net que reúne en un solo formulario tres consultas sobre un dominio o una
dirección IP: el WHOIS del dominio (quién lo registró, con qué registrador y en qué fechas), el WHOIS de la red a la que
pertenece una IP y los registros DNS publicados. También ofrece un traceroute y un escaneo de servicios.

Es útil para tener de un vistazo la ficha básica de un dominio: fechas de registro y de caducidad, registrador, servidores
de nombres y registros DNS. Para tu propio dominio sirve para comprobar que los datos del registro son correctos y que
no caduca sin que te enteres.

El servicio es gratuito para uso ocasional, pero tiene un cupo de consultas por usuario anónimo. Las cuentas de pago
quitan ese límite.

## Instalación

No hay nada que instalar. Entra en la página de [Domain Dossier](https://centralops.net/co/DomainDossier.aspx), escribe
el dominio o la IP, marca las consultas que necesitas (WHOIS y DNS, normalmente) y envía el formulario.

## Ejemplo práctico

Caso: quieres revisar cuándo caduca el dominio de tu organización y qué servidores de nombres usa. Usamos
`example.com`, reservado para ejemplos.

1. En el formulario, escribe `example.com`.
2. Marca las consultas de WHOIS del dominio y de DNS.
3. Envía el formulario y revisa la fecha de caducidad y el registrador en el bloque de WHOIS.
4. Revisa los registros NS y MX en el bloque de DNS. Si no reconoces un servidor, búscalo en otra herramienta antes de
   concluir nada.

El servicio limita las consultas anónimas, así que aquí no se muestra una salida; estos son los pasos.

## Requisitos y limitaciones

- Solo necesitas un navegador. Para uso frecuente, el cupo anónimo se agota: una cuenta de pago lo quita.
- Muchos registros de WHOIS aparecen ocultos por privacidad. La falta de datos de
  contacto no indica nada por sí sola.
- La información es la del momento de la consulta; el WHOIS puede tardar en actualizarse tras un cambio.
- No automatiza consultas en lote. Para eso hay APIs de pago.

## Errores frecuentes

- **Aparece un aviso de que no quedan unidades de servicio** → has agotado el cupo anónimo. Espera a que se renueve o usa
  otra herramienta para la misma consulta.
- **El WHOIS sale vacío o con datos redactados** → el registro está protegido por privacidad. Revisa el registrador y
  la fecha de caducidad, que suelen seguir visibles.
- **No aparecen registros DNS** → el dominio puede no tener zona publicada o estar mal escrito. Comprueba la ortografía
  antes de dar el dominio por no configurado.

## Alternativas

Robtex reúne WHOIS, DNS y reputación de un dominio con más detalle de red, y es gratuita para consultas básicas. ViewDNS
tiene utilidades separadas para cada consulta. Para inspeccionar el DNS con más control desde la terminal, DNSRecon
es la opción natural.
