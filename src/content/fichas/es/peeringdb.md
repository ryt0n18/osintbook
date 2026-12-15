---
titulo: "PeeringDB"
descripcion: "Base pública de redes de internet: qué ASN es de quién, dónde tiene presencia, qué tipo de red es y cómo se conecta, con API abierta."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

PeeringDB es un directorio **público y voluntario** donde las redes de internet declaran quiénes son: su número de
sistema autónomo (**ASN**), qué tipo de tráfico manejan, en qué puntos de intercambio (IXP) están presentes y en
qué centros de datos tienen equipos. Lo mantienen las propias redes, así que la calidad depende de cada registro.

En una investigación sirve para:

- Identificar **quién hay detrás de un ASN**, el número que agrupa las direcciones IP de un operador.
- Ver en qué **puntos de intercambio y centros de datos** está presente una red.
- Entender la **infraestructura** de una organización grande, por ejemplo si opera su propia red o depende de un
  proveedor.

Es gratuita. La lectura es pública y no pide cuenta; para editar registros hace falta una cuenta, y PeeringDB recomienda usar un correo
que figure en los datos de contacto públicos del ASN para validar la afiliación.

## Instalación

No hay que instalar nada. Consulta la web o usa la API, que responde por HTTPS. Con `curl`:

```bash
curl -s "https://www.peeringdb.com/api/net?asn=13335"
```

La API tiene un *endpoint* por tipo de objeto (`net`, `org`, `ix`, `fac`…), y los filtros se pasan como parámetros
en la URL. La documentación oficial está en docs.peeringdb.com.

## Ejemplo práctico

Quieres saber qué tipo de red es el ASN 13335, que corresponde a Cloudflare, una empresa muy grande. Lo usamos
porque el ejemplo lo exige: es información pública de una organización conocida, no de una persona. Consulta:

```bash
curl -s "https://www.peeringdb.com/api/net?asn=13335"
```

Salida resumida de nuestra prueba (los campos completos son más):

```json
{
  "name": "Cloudflare",
  "asn": 13335,
  "website": "https://www.cloudflare.com",
  "info_type": "Content",
  "info_prefixes4": 80000,
  "info_prefixes6": 30000,
  "info_ratio": "Mostly Outbound",
  "info_scope": "Global"
}
```

- `info_type`: el tipo de red que declara la organización. Aquí, «Content», red de contenido.
- `info_prefixes4` e `info_prefixes6`: el número de prefijos IPv4 e IPv6 que anuncia, declarado por la propia red.
- `info_ratio` e `info_scope`: el perfil de tráfico y el alcance geográfico que declara.

Con esos datos puedes pasar a otras consultas: el campo de red enlaza con sus puntos de intercambio y sus
ubicaciones, que se piden a sus propios *endpoints*.

## Requisitos y limitaciones

- La lectura es libre. Para crear o cambiar registros hace falta cuenta.
- Los datos los escribe cada organización: pueden estar incompletos o desactualizados.
- PeeringDB no indica en su documentación la licencia de los datos, así que consulta sus condiciones de uso antes
  de republicarlos a gran escala.
- Un ASN declara **qué dice que hace** la red, no garantiza su realidad técnica. Contrasta con otras fuentes.

## Errores frecuentes

- **La consulta devuelve `data` vacío** → el ASN no está registrado o el filtro no coincide. Prueba sin filtros
  o con la búsqueda de la web.
- **Quieres crear un registro y no puedes** → las escrituras requieren cuenta y autenticación. Sin ella, la API
  solo permite leer.
- **Los datos no cuadran con lo que ves en la red** → el registro puede estar desactualizado. Usa la fecha de
  actualización del propio registro para valorarlo.
- **Los campos de la API han cambiado respecto a un tutorial antiguo** → mira siempre la documentación actual; muchas
  guías y presentaciones son de 2018-2020.

## Alternativas

Para ver rangos y rutas en tiempo real, las herramientas de consulta BGP y los registros regionales (RIPE, ARIN…)
son complementos útiles, porque PeeringDB depende de lo que declaran las propias redes. Para la parte de
infraestructura de un dominio, Shodan o DNSlytics aportan otra visión.
