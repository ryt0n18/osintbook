// Iconos pixel 8×8 de OsintBook (CLAUDE.md §9, issue #9): uno por categoría de la taxonomía y uno para la
// marca. Cada icono es un mapa de bits de 8 filas × 8 columnas: «X» es un píxel encendido y «.» uno apagado.
// IconoPixel.astro los convierte en SVG en el build (sin JavaScript en el navegador).
import { CATEGORIAS } from "./taxonomia";

type Categoria = (typeof CATEGORIAS)[number];
export type NombreIcono = Categoria | "marca";

type MapaDeBits = readonly [string, string, string, string, string, string, string, string];

export const ICONOS: Record<NombreIcono, MapaDeBits> = {
  // Terminal con cursor: logotipo y valor por defecto.
  marca: ["XXXXXXXX", "X......X", "X.X....X", "X..X...X", "X.X..XXX", "X......X", "XXXXXXXX", "........"],

  "personas-usuarios": ["..XXXX..", ".XXXXXX.", ".XXXXXX.", "..XXXX..", "...XX...", ".XXXXXX.", "XXXXXXXX", "XXXXXXXX"],
  correos: ["........", "XXXXXXXX", "XX....XX", "X.X..X.X", "X..XX..X", "X......X", "XXXXXXXX", "........"],
  telefonos: [".XXXXXX.", ".X....X.", ".X....X.", ".X....X.", ".X....X.", ".XXXXXX.", ".XX..XX.", ".XXXXXX."],
  "redes-sociales": [".XXXXXX.", "X......X", "X.X..X.X", "X......X", ".XXXXXX.", "..XX....", "..X.....", "........"],
  "dominios-dns": ["..XXXX..", ".X.XX.X.", "X..XX..X", "XXXXXXXX", "X..XX..X", ".X.XX.X.", "..XXXX..", "........"],
  "ip-infraestructura": ["XXXXXXXX", "X.X....X", "XXXXXXXX", "X.X....X", "XXXXXXXX", "X.X....X", "XXXXXXXX", "........"],
  "imagenes-video": ["XXXXXXXX", "X......X", "X.XX...X", "X.XX...X", "X....X.X", "X.X.XXXX", "XXXXXXXX", "........"],
  geolocalizacion: ["..XXXX..", ".XX..XX.", ".XX..XX.", "..XXXX..", "...XX...", "...XX...", "........", ".XXXXXX."],
  "mapas-satelite": ["........", "XX.XX.XX", "XX.XX.XX", "XXXXXXXX", "XX.XX.XX", "XX.XX.XX", "...XX...", "..X..X.."],
  "empresas-finanzas": ["......XX", "......XX", "...XX.XX", "...XX.XX", "XX.XX.XX", "XX.XX.XX", "XX.XX.XX", "XXXXXXXX"],
  transporte: ["...XX...", "...XX...", ".XXXXXX.", "XXXXXXXX", "...XX...", "...XX...", "..XXXX..", "........"],
  criptomonedas: ["..XXXX..", ".X.XX.X.", "X..XXX.X", "X..XX..X", "X..XXX.X", ".X.XX.X.", "..XXXX..", "........"],
  "filtraciones-brechas": ["...XX...", "..XXXX..", "..XXXX..", ".XXXXXX.", ".X.XXXX.", ".X.XXXX.", ".XXXXXX.", "..XXXX.."],
  "archivo-web": ["..XXXX..", ".X.X..X.", "X..X...X", "X..XXX.X", "X......X", ".X....X.", "..XXXX..", "........"],
  "documentos-metadatos": ["XXXXX...", "X...XX..", "X...XXX.", "X.....X.", "X.XXX.X.", "X.....X.", "X.XXX.X.", "XXXXXXX."],
  "dark-web": ["........", ".XXXXXX.", "XXXXXXXX", "X..XX..X", "XXXXXXXX", ".XXXXXX.", "..X..X..", "........"],
  "frameworks-automatizacion": ["...XX...", ".XXXXXX.", ".XX..XX.", "XX....XX", "XX....XX", ".XX..XX.", ".XXXXXX.", "...XX..."],
  "wifi-radio": [".XXXXXX.", "X......X", "..XXXX..", ".X....X.", "...XX...", "..X..X..", "........", "...XX..."],
  "codigo-fuente": ["....X...", ".X..X.X.", "X..X...X", "X..X...X", ".X.X..X.", "...X....", "........", "........"],
  "noticias-desinformacion": ["XXXXXXX.", "X.....XX", "X.XXX.XX", "X.....XX", "X.XXX.XX", "X.XXX.XX", "X.....XX", "XXXXXXX."],
  "gobierno-registros": ["...XX...", "..XXXX..", "XXXXXXXX", ".X.XX.X.", ".X.XX.X.", ".X.XX.X.", "XXXXXXXX", "XXXXXXXX"],
  buscadores: [".XXX....", "X...X...", "X...X...", "X...X...", ".XXXX...", "....XX..", ".....XX.", "......XX"],
  "navegacion-opsec": ["..XXXX..", ".X....X.", ".X....X.", "XXXXXXXX", "XXX..XXX", "XXX..XXX", "XXXXXXXX", "........"],
  "inteligencia-amenazas": ["XXXXXXXX", "X..XX..X", "X..XX..X", "X..XX..X", ".X....X.", ".X.XX.X.", "..X..X..", "...XX..."],
  "analisis-visualizacion": ["X.......", "X.....X.", "X....X.X", "X.X.X...", "X..X....", "X.......", "X.......", "XXXXXXXX"],
  utilidades: ["..XXXX..", "..X..X..", "XXXXXXXX", "X......X", "XXX..XXX", "X......X", "XXXXXXXX", "........"],
};

/**
 * Trazado SVG de un icono: un rectángulo por cada tramo horizontal de píxeles encendidos, todo en un
 * único <path> para que pese poco.
 */
export function trazadoIcono(nombre: NombreIcono): string {
  const filas = ICONOS[nombre];
  const tramos: string[] = [];
  filas.forEach((fila, y) => {
    for (const encendido of fila.matchAll(/X+/g)) {
      const x = encendido.index;
      const ancho = encendido[0].length;
      tramos.push(`M${x} ${y}h${ancho}v1h-${ancho}z`);
    }
  });
  return tramos.join("");
}

// Comprobación en el build: todas las categorías tienen icono y todos los mapas miden 8×8.
for (const categoria of CATEGORIAS) {
  if (!ICONOS[categoria]) throw new Error(`src/lib/iconos-pixel.ts: falta el icono de la categoría «${categoria}»`);
}
for (const [nombre, filas] of Object.entries(ICONOS)) {
  if (filas.length !== 8 || filas.some((fila) => !/^[X.]{8}$/.test(fila))) {
    throw new Error(`src/lib/iconos-pixel.ts: el icono «${nombre}» no es un mapa de 8×8 con «X» y «.»`);
  }
}
