// Nombres visibles de los slugs de la taxonomía y de las secciones (CLAUDE.md §4 y §5.3, issue #9).
// Los textos están en src/i18n/<idioma>.json, en `ui`, con claves «<grupo>.<slug>»: «categoria.correos»,
// «plataforma.linux», «seccion.herramientas»… Si falta una, el build falla aquí en vez de pintar «undefined».
import { t, type ClaveRuta, type ClaveUI, type Idioma } from "../i18n";
import { CATEGORIAS, ESTADOS, NIVELES, PLATAFORMAS, PRECIOS, REQUISITOS } from "./taxonomia";

const GRUPOS = {
  categoria: CATEGORIAS,
  plataforma: PLATAFORMAS,
  precio: PRECIOS,
  nivel: NIVELES,
  estado: ESTADOS,
  requiere: REQUISITOS,
} as const;

type Grupo = keyof typeof GRUPOS | "seccion";
type Slug<G extends Grupo> = G extends keyof typeof GRUPOS ? (typeof GRUPOS)[G][number] : ClaveRuta;

/** Nombre visible de un slug: etiqueta("es", "categoria", "dominios-dns") → «Dominios y DNS». */
export function etiqueta<G extends Grupo>(idioma: Idioma, grupo: G, slug: Slug<G>): string {
  const texto = t(idioma, `${grupo}.${slug}` as ClaveUI);
  if (texto === undefined) {
    throw new Error(`Falta la clave «${grupo}.${slug}» en «ui» de src/i18n/${idioma}.json`);
  }
  return texto;
}

/** Licencia tal como se enseña: los valores especiales se traducen y los SPDX se dejan igual. */
export function etiquetaLicencia(idioma: Idioma, licencia: string): string {
  if (licencia === "servicio") return t(idioma, "licencia.servicio");
  if (licencia === "propietaria") return t(idioma, "licencia.propietaria");
  return licencia;
}
