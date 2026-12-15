// Fuente pixel propia de 5×7 para escribir en las imágenes que se generan en el build (issue #44).
// Solo mayúsculas, como los títulos de la web: el texto se pasa a mayúsculas y se le quitan las tildes
// (la Ñ se conserva). Un carácter que no está en la fuente se dibuja como espacio.
import type { Lienzo } from "./png";

type Glifo = readonly [string, string, string, string, string, string, string];

const V = ".....";
const GLIFOS: Record<string, Glifo> = {
  A: [".XXX.", "X...X", "X...X", "XXXXX", "X...X", "X...X", "X...X"],
  B: ["XXXX.", "X...X", "X...X", "XXXX.", "X...X", "X...X", "XXXX."],
  C: [".XXX.", "X...X", "X....", "X....", "X....", "X...X", ".XXX."],
  D: ["XXXX.", "X...X", "X...X", "X...X", "X...X", "X...X", "XXXX."],
  E: ["XXXXX", "X....", "X....", "XXXX.", "X....", "X....", "XXXXX"],
  F: ["XXXXX", "X....", "X....", "XXXX.", "X....", "X....", "X...."],
  G: [".XXX.", "X...X", "X....", "X.XXX", "X...X", "X...X", ".XXXX"],
  H: ["X...X", "X...X", "X...X", "XXXXX", "X...X", "X...X", "X...X"],
  I: [".XXX.", "..X..", "..X..", "..X..", "..X..", "..X..", ".XXX."],
  J: ["..XXX", "...X.", "...X.", "...X.", "...X.", "X..X.", ".XX.."],
  K: ["X...X", "X..X.", "X.X..", "XX...", "X.X..", "X..X.", "X...X"],
  L: ["X....", "X....", "X....", "X....", "X....", "X....", "XXXXX"],
  M: ["X...X", "XX.XX", "X.X.X", "X.X.X", "X...X", "X...X", "X...X"],
  N: ["X...X", "X...X", "XX..X", "X.X.X", "X..XX", "X...X", "X...X"],
  Ñ: [".XXX.", V, "X...X", "XX..X", "X.X.X", "X..XX", "X...X"],
  O: [".XXX.", "X...X", "X...X", "X...X", "X...X", "X...X", ".XXX."],
  P: ["XXXX.", "X...X", "X...X", "XXXX.", "X....", "X....", "X...."],
  Q: [".XXX.", "X...X", "X...X", "X...X", "X.X.X", "X..X.", ".XX.X"],
  R: ["XXXX.", "X...X", "X...X", "XXXX.", "X.X..", "X..X.", "X...X"],
  S: [".XXXX", "X....", "X....", ".XXX.", "....X", "....X", "XXXX."],
  T: ["XXXXX", "..X..", "..X..", "..X..", "..X..", "..X..", "..X.."],
  U: ["X...X", "X...X", "X...X", "X...X", "X...X", "X...X", ".XXX."],
  V: ["X...X", "X...X", "X...X", "X...X", "X...X", ".X.X.", "..X.."],
  W: ["X...X", "X...X", "X...X", "X.X.X", "X.X.X", "X.X.X", ".X.X."],
  X: ["X...X", "X...X", ".X.X.", "..X..", ".X.X.", "X...X", "X...X"],
  Y: ["X...X", "X...X", ".X.X.", "..X..", "..X..", "..X..", "..X.."],
  Z: ["XXXXX", "....X", "...X.", "..X..", ".X...", "X....", "XXXXX"],
  "0": [".XXX.", "X...X", "X..XX", "X.X.X", "XX..X", "X...X", ".XXX."],
  "1": ["..X..", ".XX..", "..X..", "..X..", "..X..", "..X..", ".XXX."],
  "2": [".XXX.", "X...X", "....X", "...X.", "..X..", ".X...", "XXXXX"],
  "3": ["XXXX.", "....X", "....X", ".XXX.", "....X", "....X", "XXXX."],
  "4": ["...X.", "..XX.", ".X.X.", "X..X.", "XXXXX", "...X.", "...X."],
  "5": ["XXXXX", "X....", "XXXX.", "....X", "....X", "X...X", ".XXX."],
  "6": [".XXX.", "X....", "X....", "XXXX.", "X...X", "X...X", ".XXX."],
  "7": ["XXXXX", "....X", "...X.", "..X..", ".X...", ".X...", ".X..."],
  "8": [".XXX.", "X...X", "X...X", ".XXX.", "X...X", "X...X", ".XXX."],
  "9": [".XXX.", "X...X", "X...X", ".XXXX", "....X", "....X", ".XXX."],
  " ": [V, V, V, V, V, V, V],
  ".": [V, V, V, V, V, "..X..", "..X.."],
  ",": [V, V, V, V, V, "..X..", ".X..."],
  ":": [V, "..X..", "..X..", V, "..X..", "..X..", V],
  ";": [V, "..X..", "..X..", V, "..X..", "..X..", ".X..."],
  "-": [V, V, V, ".XXX.", V, V, V],
  _: [V, V, V, V, V, V, "XXXXX"],
  _: [V, V, V, V, V, V, "XXXXX"],
  "'": ["..X..", "..X..", V, V, V, V, V],
  '"': [".X.X.", ".X.X.", V, V, V, V, V],
  "/": ["....X", "....X", "...X.", "..X..", ".X...", "X....", "X...."],
  "(": ["...X.", "..X..", ".X...", ".X...", ".X...", "..X..", "...X."],
  ")": [".X...", "..X..", "...X.", "...X.", "...X.", "..X..", ".X..."],
  "?": [".XXX.", "X...X", "....X", "...X.", "..X..", V, "..X.."],
  "¿": ["..X..", V, "..X..", ".X...", "X....", "X...X", ".XXX."],
  "!": ["..X..", "..X..", "..X..", "..X..", "..X..", V, "..X.."],
  "¡": ["..X..", V, "..X..", "..X..", "..X..", "..X..", "..X.."],
  "&": [".XX..", "X..X.", "X.X..", ".X...", "X.X.X", "X..X.", ".XX.X"],
  "+": [V, "..X..", "..X..", "XXXXX", "..X..", "..X..", V],
  "·": [V, V, V, "..X..", V, V, V],
  "@": [".XXX.", "X...X", "X.XXX", "X.X.X", "X.XXX", "X....", ".XXX."],
  "#": [".X.X.", ".X.X.", "XXXXX", ".X.X.", "XXXXX", ".X.X.", ".X.X."],
  "=": [V, V, "XXXXX", V, "XXXXX", V, V],
};

/** Columnas y filas de un glifo, y separación entre letras (en píxeles de la fuente, antes de escalar). */
export const GLIFO_ANCHO = 5;
export const GLIFO_ALTO = 7;
const SEPARACION = 1;

/** Texto tal como se puede dibujar: mayúsculas, sin tildes (salvo la Ñ). */
export function normalizar(texto: string): string {
  return [...texto.toUpperCase()]
    .map((c) => (c === "Ñ" ? c : c.normalize("NFD").replace(/[̀-ͯ]/g, "")))
    .join("");
}

/** Ancho en píxeles de un texto ya normalizado. */
export function anchoTexto(texto: string, escala: number): number {
  const n = [...texto].length;
  return n === 0 ? 0 : (n * (GLIFO_ANCHO + SEPARACION) - SEPARACION) * escala;
}

/** Parte el texto en líneas de como mucho `maxCaracteres`, por palabras (una palabra más larga se corta). */
export function partirLineas(texto: string, maxCaracteres: number): string[] {
  const lineas: string[] = [];
  let actual = "";
  const cerrar = () => {
    if (actual) lineas.push(actual);
    actual = "";
  };
  for (let palabra of normalizar(texto).split(/\s+/).filter(Boolean)) {
    while (palabra.length > maxCaracteres) {
      cerrar();
      lineas.push(palabra.slice(0, maxCaracteres));
      palabra = palabra.slice(maxCaracteres);
    }
    if (actual && actual.length + 1 + palabra.length > maxCaracteres) cerrar();
    actual = actual ? `${actual} ${palabra}` : palabra;
  }
  if (actual) lineas.push(actual);
  return lineas;
}

/** Dibuja un texto ya normalizado con su esquina superior izquierda en (x, y). */
export function dibujarTexto(lienzo: Lienzo, texto: string, x: number, y: number, escala: number, color: number): void {
  let cursor = x;
  for (const caracter of texto) {
    const glifo = GLIFOS[caracter] ?? GLIFOS[" "];
    glifo.forEach((fila, gy) => {
      for (let gx = 0; gx < GLIFO_ANCHO; gx++) {
        if (fila[gx] === "X") lienzo.rect(cursor + gx * escala, y + gy * escala, escala, escala, color);
      }
    });
    cursor += (GLIFO_ANCHO + SEPARACION) * escala;
  }
}

// Comprobación en el build: todos los glifos miden 5×7.
for (const [caracter, glifo] of Object.entries(GLIFOS)) {
  if (glifo.length !== GLIFO_ALTO || glifo.some((fila) => !/^[X.]{5}$/.test(fila))) {
    throw new Error(`src/lib/fuente-pixel.ts: el glifo «${caracter}» no es de 5×7 con «X» y «.»`);
  }
}
