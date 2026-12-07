// Qué secciones del sitio existen ya, para que la cabecera y el pie solo enlacen páginas publicadas
// (si no, lychee falla en la CI por enlaces rotos). Issue #9.
//
// Se deduce de src/pages siguiendo la convención de CLAUDE.md §4: una sección con slug traducido vive en
// src/pages/[idioma]/[<seccion>]/… (o [...<seccion>] si su ruta lleva barra, como legal/…). Cuenta como
// publicada cuando existe su página principal: [<seccion>]/index.astro, [<seccion>].astro o
// [...<seccion>].astro. Las páginas de dentro (p. ej. [herramientas]/[slug].astro, las fichas) no bastan:
// sin el listado, /es/herramientas/ no existe. Al crear la página principal, su enlace aparece solo.
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { IDIOMA_POR_DEFECTO, segmento, type ClaveRuta } from "../i18n";
import es from "../i18n/es.json";

function listaArchivos(carpeta: string): string[] {
  return readdirSync(carpeta, { withFileTypes: true }).flatMap((entrada) => {
    const ruta = join(carpeta, entrada.name);
    return entrada.isDirectory() ? [ruta, ...listaArchivos(ruta)] : [ruta];
  });
}

// El build y `astro dev` se ejecutan desde la raíz del proyecto.
const rutasPaginas = listaArchivos(join(process.cwd(), "src", "pages")).map((ruta) => ruta.replaceAll("\\", "/"));

const CLAVES = Object.keys(es.rutas) as ClaveRuta[];

/** true si ya hay una página para esa sección (la portada siempre existe). */
export function seccionPublicada(clave: ClaveRuta): boolean {
  if (clave === "inicio") return true;
  // «aviso-legal» → «legal/aviso-legal»: la sirve la plantilla de su primera parte, [...legal].
  const primera = segmento(IDIOMA_POR_DEFECTO, clave).split("/")[0];
  const padre = CLAVES.find((k) => segmento(IDIOMA_POR_DEFECTO, k) === primera) ?? clave;
  const principales = [clave, padre].flatMap((k) => [`/[${k}]/index.astro`, `/[${k}].astro`, `/[...${k}].astro`]);
  return rutasPaginas.some((ruta) => principales.some((fin) => ruta.endsWith(fin)));
}

/** Solo las secciones de la lista que ya existen, en el mismo orden. */
export const publicadas = (claves: readonly ClaveRuta[]) => claves.filter(seccionPublicada);
