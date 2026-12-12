---
titulo: "Picarta"
descripcion: "Herramienta de IA que estima dónde se tomó una foto. Útil para revisar lo que revela una imagen tuya antes de publicarla. Uso y riesgos."
actualizada: 2026-12-12
---

## Qué es y para qué sirve

Picarta estima el lugar donde se tomó una foto a partir de su contenido visual: arquitectura, vegetación, señales,
relieve. No depende de los metadatos (EXIF), así que sirve aunque la imagen no tenga ubicación incrustada. Devuelve
ciudad, país, coordenadas y un nivel de confianza para cada predicción.

Usos legítimos:

- **Revisar tu propia imagen** antes de publicarla, para ver qué detalles delatan dónde estás.
- Dar **contexto geográfico** a una foto de la que tienes dudas, siempre junto a otras pruebas.
- Aprender geolocalización de imágenes en formación.

El riesgo es claro: la misma herramienta puede ubicar dónde se encuentra una persona a partir de una foto suya.
Úsala con fotos tuyas o con imágenes públicas cuyo contexto conoces.

## Instalación

Se usa desde la web, `picarta.ai`. Sin cuenta se ofrece una vista previa; según la propia web, las coordenadas exactas
y el mapa de predicciones requieren registrarse.

Para usarla desde Python hay un cliente oficial:

```bash
pip install picarta
```

La API necesita un token de tu cuenta. Según el README oficial del cliente, la API está disponible solo para cuentas
de empresa, previa solicitud. Para comprobar que la API responde sin token, puedes consultar las regiones admitidas de
un país. Por ejemplo, para Italia:

```bash
curl -s https://api.picarta.ai/v1/admin1/IT
```

Devuelve una lista de regiones que empieza así: `{"admin1_regions":["Abruzzo","Basilicata","Calabria",…]}`.
Es una consulta pública que no envía ninguna imagen.

## Ejemplo práctico

Quieres saber qué revela una foto tuya de tu calle antes de subirla a una red social. Pasos:

1. Usa una foto tuya, sin editar, de un lugar que tú conoces. Así puedes medir si la herramienta acierta.
2. Súbela a la web o pásala como archivo al cliente de Python, indicando el país si lo sabes. Limitar el país mejora
   el resultado.
3. Revisa todas las predicciones, no solo la primera, y compara ciudad y país con lo que es real.
4. Si acierta, mira qué detalle lo permite: un cartel, una fachada, el tipo de vegetación. Difumínalo o recorta la
   imagen antes de publicarla.

Aquí no se muestra una predicción: esta ficha no incluye resultados sobre fotos de nadie.

## Requisitos y limitaciones

- Según la web, las coordenadas y los niveles de confianza piden cuenta.
- La API es para cuentas de empresa, según su README oficial.
- Es una estimación, no una certeza. Su precisión varía mucho: acierta mejor en calles, monumentos y paisajes con
  rasgos reconocibles, y falla en interiores o cielos.
- No hay una evaluación independiente y reciente de su precisión que se pueda citar aquí. Conviene probarla con fotos
  cuyo lugar conoces.

## Errores frecuentes

- **Acierta el país, no la ciudad** → es normal en fotos sin rasgos locales. Baja el nivel de detalle y contrasta con
  otros indicios.
- **Error de autenticación en la API** → revisa que el token es el de tu cuenta y que tu cuenta tiene acceso a la API.
- **Resultados incoherentes** → prueba con otra toma de la misma escena o añade un contexto breve, como el tipo de lugar.

## Alternativas

Para comprobar un lugar sin IA, compara la imagen con mapas y vistas de calle como OpenStreetMap o Google Earth.
Para verificar la hora y la orientación de una foto, SunCalc calcula la posición del sol en cualquier lugar y fecha.
