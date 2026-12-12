// Codificador PNG mínimo para las imágenes que se generan en el build (issue #44): apple-touch-icon e
// imágenes Open Graph. Solo PNG con paleta (pocos colores, como el pixel art de la web), sin dependencias:
// la compresión es la de node:zlib.
import { deflateSync } from "node:zlib";

export type Rgb = readonly [number, number, number];

/** Lienzo de píxeles con paleta: cada byte es el índice de un color de la paleta. */
export class Lienzo {
  readonly pixeles: Uint8Array;

  constructor(
    readonly ancho: number,
    readonly alto: number,
    fondo = 0,
  ) {
    this.pixeles = new Uint8Array(ancho * alto).fill(fondo);
  }

  /** Rectángulo relleno; lo que se sale del lienzo se recorta. */
  rect(x: number, y: number, ancho: number, alto: number, color: number): void {
    const x0 = Math.max(0, x), y0 = Math.max(0, y);
    const x1 = Math.min(this.ancho, x + ancho), y1 = Math.min(this.alto, y + alto);
    for (let fila = y0; fila < y1; fila++) this.pixeles.fill(color, fila * this.ancho + x0, fila * this.ancho + x1);
  }

  png(paleta: readonly Rgb[]): Uint8Array<ArrayBuffer> {
    return codificarPng(this.ancho, this.alto, paleta, this.pixeles);
  }
}

const TABLA_CRC = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});

function crc32(datos: Uint8Array): number {
  let c = 0xffffffff;
  for (const byte of datos) c = TABLA_CRC[(c ^ byte) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function bloque(tipo: string, datos: Uint8Array): Uint8Array {
  const salida = new Uint8Array(12 + datos.length);
  const vista = new DataView(salida.buffer);
  vista.setUint32(0, datos.length);
  salida.set(new TextEncoder().encode(tipo), 4);
  salida.set(datos, 8);
  vista.setUint32(8 + datos.length, crc32(salida.subarray(4, 8 + datos.length)));
  return salida;
}

/** PNG de 8 bits con paleta (tipo de color 3). `pixeles` son índices de la paleta, fila a fila. */
export function codificarPng(ancho: number, alto: number, paleta: readonly Rgb[], pixeles: Uint8Array): Uint8Array<ArrayBuffer> {
  if (pixeles.length !== ancho * alto) throw new Error("codificarPng: el número de píxeles no cuadra con el tamaño");
  if (paleta.length === 0 || paleta.length > 256) throw new Error("codificarPng: la paleta debe tener de 1 a 256 colores");

  const cabecera = new Uint8Array(13);
  const vista = new DataView(cabecera.buffer);
  vista.setUint32(0, ancho);
  vista.setUint32(4, alto);
  cabecera.set([8, 3, 0, 0, 0], 8); // 8 bits, paleta, deflate, filtro estándar, sin entrelazado

  // Cada fila empieza con el byte de filtro (0 = ninguno).
  const crudo = new Uint8Array((ancho + 1) * alto);
  for (let fila = 0; fila < alto; fila++) crudo.set(pixeles.subarray(fila * ancho, (fila + 1) * ancho), fila * (ancho + 1) + 1);

  const partes = [
    new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    bloque("IHDR", cabecera),
    bloque("PLTE", new Uint8Array(paleta.flat())),
    bloque("IDAT", new Uint8Array(deflateSync(crudo, { level: 9 }))),
    bloque("IEND", new Uint8Array()),
  ];
  const salida = new Uint8Array(partes.reduce((total, p) => total + p.length, 0));
  let desplazamiento = 0;
  for (const parte of partes) {
    salida.set(parte, desplazamiento);
    desplazamiento += parte.length;
  }
  return salida;
}
