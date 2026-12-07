// Herramientas con su texto en un idioma (issue #11). Lo usan la portada, la ficha y la tarjeta; el listado
// del #4 puede usarlo igual.
import { getCollection, type CollectionEntry } from "astro:content";
import type { Idioma } from "../i18n";

export interface HerramientaConFicha {
  slug: string;
  datos: CollectionEntry<"herramientas">["data"];
  ficha: CollectionEntry<"fichas">;
}

/** Todas las herramientas que tienen ficha en ese idioma, ordenadas por nombre. */
export async function herramientasConFicha(idioma: Idioma): Promise<HerramientaConFicha[]> {
  const [herramientas, fichas] = await Promise.all([getCollection("herramientas"), getCollection("fichas")]);
  const porId = new Map(fichas.map((f) => [f.id, f]));
  return herramientas
    .flatMap((h) => {
      const ficha = porId.get(`${idioma}/${h.id}`);
      return ficha ? [{ slug: h.id, datos: h.data, ficha }] : [];
    })
    .sort((a, b) => a.datos.nombre.localeCompare(b.datos.nombre, idioma));
}
