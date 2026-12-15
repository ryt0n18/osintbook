// Iconos pixel 8×8 de OsintBook (CLAUDE.md §9, issue #9): uno por categoría de la taxonomía. El de la
// marca es el logo (src/lib/logo.ts, issue #42). Cada icono es un mapa de bits de 8 filas × 8 columnas: «X» es un píxel encendido y «.» uno apagado.
// IconoPixel.astro los convierte en SVG en el build (sin JavaScript en el navegador).
import { CATEGORIAS } from "./taxonomia";

type Categoria = (typeof CATEGORIAS)[number];
export type NombreIcono = Categoria;

type MapaDeBits = readonly [string, string, string, string, string, string, string, string];

export const ICONOS: Record<NombreIcono, MapaDeBits> = {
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

// ---------- Iconos de los apartados de una ficha (CLAUDE.md §5.2, en el mismo orden) ----------
// Se pintan en los títulos del texto de la ficha con CSS (máscara), así que van como URL de datos SVG.
export const ICONOS_APARTADO: readonly MapaDeBits[] = [
  // 1. Qué es y para qué sirve: «i» en un círculo
  ["..XXXX..", ".X....X.", "X..XX..X", "X......X", "X..XX..X", "X..XX..X", ".X....X.", "..XXXX.."],
  // 2. Instalación: flecha de descarga
  ["...XX...", "...XX...", "...XX...", "XXXXXXXX", ".XXXXXX.", "..XXXX..", "...XX...", "XXXXXXXX"],
  // 3. Ejemplo práctico: terminal
  ["XXXXXXXX", "X......X", "X.X....X", "X..X...X", "X.X....X", "X...XX.X", "X......X", "XXXXXXXX"],
  // 4. Requisitos y limitaciones: lista con casillas
  ["XX.XXXXX", "XX......", "........", "XX.XXXXX", "XX......", "........", "XX.XXXXX", "XX......"],
  // 5. Errores frecuentes: triángulo de aviso
  ["...XX...", "..X..X..", "..X..X..", ".X.XX.X.", ".X.XX.X.", "X......X", "X..XX..X", "XXXXXXXX"],
  // 6. Alternativas: flechas en dos sentidos
  ["..X.....", ".XX.....", "XXXXXXXX", ".XX.....", ".....XX.", "XXXXXXXX", ".....XX.", ".....X.."],
];

/** Trazado SVG de cualquier mapa de bits cuadrado (filas de «X» y «.»). */
export function trazadoMapa(filas: readonly string[]): string {
  const tramos: string[] = [];
  filas.forEach((fila, y) => {
    for (const encendido of fila.matchAll(/X+/g)) {
      tramos.push(`M${encendido.index} ${y}h${encendido[0].length}v1h-${encendido[0].length}z`);
    }
  });
  return tramos.join("");
}

/** URL de datos de un mapa de bits, para usarla como máscara en CSS (el color lo pone `background`). */
export function urlDatosMapa(filas: readonly string[]): string {
  const lado = filas.length;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${lado} ${lado}" shape-rendering="crispEdges"><path d="${trazadoMapa(filas)}"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

// ---------- Sello de cada herramienta ----------
// No usamos logos ajenos (son marcas y romperían la estética): cada herramienta tiene un sello pixel 8×8,
// simétrico como un identicono, que sale de su slug. Siempre el mismo para la misma herramienta.

/** FNV-1a de 32 bits. */
function hash32(texto: string, semilla = 0x811c9dc5): number {
  let h = semilla >>> 0;
  for (let i = 0; i < texto.length; i++) {
    h ^= texto.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h;
}

/** Mapa de bits 8×8 del sello: 4 columnas sacadas del hash y reflejadas, con un mínimo de relleno. */
export function mapaSello(slug: string): MapaDeBits {
  for (let intento = 0; ; intento++) {
    const bits = [hash32(slug, 0x811c9dc5 + intento), hash32(`${slug}#`, 0x01000193 + intento)];
    const filas = Array.from({ length: 8 }, (_, y) => {
      const mitad = Array.from({ length: 4 }, (_, x) => {
        const n = y * 4 + x;
        return ((bits[y < 4 ? 0 : 1]! >>> (n & 31)) & 1) ? "X" : ".";
      }).join("");
      return mitad + [...mitad].reverse().join("");
    });
    const encendidos = filas.join("").split("X").length - 1;
    if ((encendidos >= 20 && encendidos <= 44) || intento > 20) return filas as unknown as MapaDeBits;
  }
}
