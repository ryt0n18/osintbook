// Idiomas, rutas traducidas y textos de interfaz. Todo sale de los JSON de esta carpeta: añadir un idioma es
// añadir su JSON (con las mismas claves que es.json) y listarlo en idiomas.json.
import config from "./idiomas.json";
import es from "./es.json";

export type Idioma = string;
type Diccionario = typeof es;
export type ClaveRuta = keyof Diccionario["rutas"];
export type ClaveUI = keyof Diccionario["ui"];

const archivos = import.meta.glob<Diccionario>("./*.json", { eager: true, import: "default" });

export const IDIOMAS: readonly Idioma[] = config.idiomas;
export const IDIOMA_POR_DEFECTO: Idioma = config.porDefecto;
export const IDIOMA_X_DEFAULT: Idioma = config.xDefault;

const diccionarios: Record<Idioma, Diccionario> = Object.fromEntries(
  IDIOMAS.map((idioma) => {
    const dic = archivos[`./${idioma}.json`];
    if (!dic) throw new Error(`Falta src/i18n/${idioma}.json (está en idiomas.json).`);
    for (const seccion of ["rutas", "ui"] as const) {
      const faltan = Object.keys(es[seccion]).filter((k) => !(k in dic[seccion]));
      if (faltan.length) throw new Error(`src/i18n/${idioma}.json: faltan claves en «${seccion}»: ${faltan.join(", ")}`);
    }
    return [idioma, dic];
  }),
);

export const nombreIdioma = (idioma: Idioma) => diccionarios[idioma].nombre;

/** Texto de interfaz en un idioma. */
export function t(idioma: Idioma, clave: ClaveUI): string {
  return diccionarios[idioma].ui[clave];
}

/** Segmento de ruta traducido (p. ej. «herramientas» → «tools»). */
export function segmento(idioma: Idioma, clave: ClaveRuta): string {
  return diccionarios[idioma].rutas[clave];
}

/**
 * URL interna de una página en un idioma: url("en", "herramientas", "sherlock") → "/en/tools/sherlock/".
 * Siempre con barra final (trailingSlash: "always").
 */
export function url(idioma: Idioma, clave: ClaveRuta = "inicio", ...resto: string[]): string {
  const partes = [idioma, segmento(idioma, clave), ...resto].filter(Boolean);
  return `/${partes.join("/")}/`;
}

/** URLs de la misma página en todos los idiomas (para hreflang y el selector de idioma). */
export function alternativas(clave: ClaveRuta = "inicio", ...resto: string[]): Record<Idioma, string> {
  return Object.fromEntries(IDIOMAS.map((idioma) => [idioma, url(idioma, clave, ...resto)]));
}

/** getStaticPaths para una sección: un path por idioma con su segmento traducido en `param`. */
export function rutasDeSeccion(clave: ClaveRuta, param: string) {
  return IDIOMAS.map((idioma) => ({
    params: { idioma, [param]: segmento(idioma, clave) },
    props: { idioma },
  }));
}
