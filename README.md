# OsintBook

El manual abierto de herramientas OSINT: fichas con instalación verificada por sistema, ejemplos prácticos,
tutoriales en varios idiomas, guías por tipo de investigación, glosario y ética. Educativo y defensivo.

> **Estado:** fase F1 (esqueleto y diseño). La web aún no tiene contenido.

## Desarrollo

Necesitas Node.js 26 LTS (versión en `.nvmrc`; recomendado instalarlo con [fnm](https://github.com/Schniz/fnm)).

```bash
npm ci
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```

## Publicación

No se publica a mano. Cloudflare Workers construye y publica la web sola:

- Al fusionar un PR en `main`, se actualiza la web.
- Cada PR tiene su propia previsualización: Cloudflare deja el enlace en el PR.

Hasta la fase F4 la web lleva `noindex` y no aparece en buscadores.

## Documentos

- [`docs/PLAN.md`](docs/PLAN.md) — plan, taxonomía, arquitectura, fases y reparto.
- [`CLAUDE.md`](CLAUDE.md) — normas del proyecto (las siguen las personas y sus asistentes de IA).
- [`CONTRIBUTING.md`](CONTRIBUTING.md) — cómo se trabaja en el repo.
- [`docs/investigacion/`](docs/investigacion/) — investigación del ecosistema OSINT en varios idiomas e
  inventario de herramientas.
- [`docs/maquetas/`](docs/maquetas/) — maquetas de diseño (elegida: D, monocromo).

## Ética

OsintBook es educativa. Incluye herramientas de uso delicado (buscadores de personas, filtraciones, dark
web…) explicadas con datos ficticios, pero no stalkerware, spyware, volcados de filtraciones descargables ni
herramientas de ataque (normas, §2). Si crees que algo publicado aquí no debería estarlo, abre
una petición de retirada (plantilla «Retirada de contenido»).

## Licencias

Código bajo [MIT](LICENSE). Contenido bajo [CC BY-SA 4.0](LICENSE-CONTENIDO.md).
