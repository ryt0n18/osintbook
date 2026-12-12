---
titulo: "ViewDNS.info"
descripcion: "Caja de herramientas web para consultar DNS, historial de IP, WHOIS y cabeceras HTTP, sin instalar nada. Útil para revisar tu propia infraestructura."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

ViewDNS.info es una web con decenas de utilidades pequeñas para investigar dominios y direcciones IP. Cada una tiene
su propia página: consultar los registros DNS de un dominio, ver qué dominios han apuntado antes a una IP, comprobar
las cabeceras que devuelve un servidor web, revisar la propagación de un cambio de DNS o consultar el WHOIS.

Sirve para consultas puntuales. Si quieres revisar un dominio concreto y ver de un vistazo cómo está montado
(servidores de correo, servidores de nombres, IP que usa), esta web te da cada dato en una página distinta, sin
programar nada. El uso defensivo típico es revisar tu propio dominio: ¿a qué IP apunta?, ¿qué historial tiene?,
¿qué cabeceras expones?

Es un servicio en línea y gratuito en su uso básico. Tiene además planes de pago y una API para automatizar
consultas.

## Instalación

No hay nada que instalar. Entra en [viewdns.info](https://viewdns.info/), elige la utilidad en el menú y escribe el
dominio o la IP. Si necesitas consultas automáticas desde un programa, la API está documentada en la web oficial
(apartado de la API); para usarla hace falta una clave.

## Ejemplo práctico

Caso: quieres saber qué IP ha usado tu dominio en el pasado, por ejemplo para comprobar que un servicio antiguo ya no
apunta a un servidor que controlas. Usamos `example.com`, dominio reservado para ejemplos.

1. Abre la utilidad de historial de IP desde el menú de la web.
2. Escribe `example.com` en el campo y envía el formulario.
3. Revisa la lista de IP con sus fechas aproximadas.
4. Compara la IP actual con la que tu organización tiene registrada. Si aparece una IP que no reconoces, búscala con
   otra herramienta, como Robtex, antes de sacar conclusiones.

El servicio bloquea las consultas automáticas, así que aquí no se muestra una salida;
estos son los pasos.

## Requisitos y limitaciones

- Solo necesitas un navegador. Para uso intensivo o automático hacen falta la API y, según el plan, una clave.
- Los datos son los que el servicio ha recopilado. Si un dominio es nuevo o poco visible, puede haber pocos resultados.
- No ve tu red interna ni los servidores que no tienen nombre público.
- El WHOIS puede venir oculto por privacidad: la falta de datos no significa nada por sí sola.

## Errores frecuentes

- **Aparece una pantalla de verificación en vez del resultado** → el servicio pide comprobar que eres una persona.
  Espera un rato, usa el navegador habitual y no repitas consultas seguidas.
- **La lista de IP sale vacía** → el dominio no tiene historial registrado. Prueba con la IP en la utilidad de IP
  y compara con otras fuentes.
- **Cambias de página y pierdes el dominio escrito** → vuelve a introducirlo en cada utilidad; cada una es un
  formulario independiente.

## Alternativas

Para consultas parecidas con más vistas de red, Robtex es la alternativa natural. Si lo que necesitas es el titular
del dominio y los registros de contacto, Domain Dossier reúne WHOIS y DNS en una sola página. ViewDNS es útil cuando
quieres una utilidad concreta y rápida.
