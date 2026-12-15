// Imágenes Open Graph (issue #44): /og/<idioma>/portada.png y /og/<idioma>/<slug>.png para cada ficha.
// Se generan en el build (CLAUDE.md §9). Base.astro las enlaza en og:image; las páginas sin imagen propia
// usan la de la portada de su idioma.
import type { APIRoute, GetStaticPaths } from "astro";
import { IDIOMAS, t, type Idioma } from "../../../i18n";
import { etiqueta } from "../../../lib/etiquetas";
import { herramientasConFicha } from "../../../lib/herramientas";
import { MARCA, OG_PORTADA, imagenSocial } from "../../../lib/imagen-social";

interface Props {
  antetitulo?: string;
  titulo: string;
  subtitulo?: string;
}

export const getStaticPaths = (async () => {
  const rutas = await Promise.all(
    IDIOMAS.map(async (idioma: Idioma) => {
      const fichas = await herramientasConFicha(idioma);
      if (fichas.some((h) => h.slug === OG_PORTADA)) {
        throw new Error(`src/pages/og: una herramienta no puede llamarse «${OG_PORTADA}» (choca con la imagen de la portada)`);
      }
      return [
        { params: { idioma, nombre: OG_PORTADA }, props: { titulo: MARCA, subtitulo: t(idioma, "sitio.lema") } },
        ...fichas.map((h) => ({
          params: { idioma, nombre: h.slug },
          props: {
            antetitulo: MARCA,
            titulo: h.datos.nombre,
            subtitulo: h.datos.categorias.map((c) => etiqueta(idioma, "categoria", c)).join(" · "),
          },
        })),
      ];
    }),
  );
  return rutas.flat();
}) satisfies GetStaticPaths;

export const GET: APIRoute<Props> = ({ props }) =>
  new Response(imagenSocial(props), { headers: { "Content-Type": "image/png" } });
