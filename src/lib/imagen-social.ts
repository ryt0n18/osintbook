// Imágenes que se generan en el build (issue #44), con el logo y la fuente pixel:
// - apple-touch-icon (180×180): el icono de iOS al guardar la web en la pantalla de inicio;
// - imágenes Open Graph (1200×630): las que salen al compartir un enlace en redes y mensajería.
// Los textos llegan ya traducidos (i18n o contenido); aquí solo se escribe la marca.
import type { Idioma } from "../i18n";
import { GLIFO_ALTO, anchoTexto, dibujarTexto, normalizar, partirLineas } from "./fuente-pixel";
import { LOGO_64, type MapaLogo } from "./logo";
import { Lienzo, type Rgb } from "./png";

// Mismos colores que las variables --logo-* de src/styles/global.css (un PNG no puede leer variables CSS).
const FONDO = 0, TINTA = 1, GRIS = 2, SOMBRA = 3;
const PALETA: readonly Rgb[] = [
  [0x00, 0x00, 0x00],
  [0xe8, 0xe8, 0xe8],
  [0x94, 0x94, 0x94],
  [0x3a, 0x3a, 0x3a],
];
const TONOS: Record<string, number> = { ".": FONDO, X: TINTA, o: GRIS, d: SOMBRA };

export const MARCA = "OSINTBOOK";
export const OG_ANCHO = 1200;
export const OG_ALTO = 630;
/** Nombre de la imagen Open Graph de la portada de cada idioma (y la que usan las páginas sin imagen propia). */
export const OG_PORTADA = "portada";

/** Ruta pública de una imagen Open Graph: /og/<idioma>/<nombre>.png (nombre: «portada» o el slug de una herramienta). */
export function rutaImagenSocial(idioma: Idioma, nombre: string = OG_PORTADA): string {
  return `/og/${idioma}/${nombre}.png`;
}

function dibujarLogo(lienzo: Lienzo, mapa: MapaLogo, x: number, y: number, escala: number): void {
  mapa.forEach((fila, my) => {
    [...fila].forEach((c, mx) => {
      if (c !== ".") lienzo.rect(x + mx * escala, y + my * escala, escala, escala, TONOS[c]);
    });
  });
}

/** apple-touch-icon: el logo de 64 a ×2 (128 px), centrado en 180×180 sobre negro. iOS redondea las esquinas. */
export function iconoApple(): Uint8Array<ArrayBuffer> {
  const lado = 180, escala = 2, logo = LOGO_64.length * escala;
  const lienzo = new Lienzo(lado, lado, FONDO);
  dibujarLogo(lienzo, LOGO_64, (lado - logo) / 2, (lado - logo) / 2, escala);
  return lienzo.png(PALETA);
}

interface Bloque {
  lineas: string[];
  escala: number;
  color: number;
}

const interlineado = (escala: number) => 3 * escala;
const altoBloque = (b: Bloque) => b.lineas.length * GLIFO_ALTO * b.escala + (b.lineas.length - 1) * interlineado(b.escala);
const caben = (ancho: number, escala: number) => Math.floor((ancho / escala + 1) / 6);

/**
 * El texto en la escala más grande (de las dadas) en la que quepa en `maxLineas` sin partir ninguna palabra
 * («CLOUD_ENUM» no debe salir como «CLOUD_ENU / M»); si no hay, la primera en la que quepa aunque parta
 * palabras; y si tampoco, recortado con «…».
 */
function ajustar(texto: string, ancho: number, escalas: number[], maxLineas: number, color: number): Bloque {
  const palabraMasLarga = Math.max(...normalizar(texto).split(/\s+/).map((p) => [...p].length));
  for (const escala of escalas) {
    const max = caben(ancho, escala);
    const lineas = partirLineas(texto, max);
    if (palabraMasLarga <= max && lineas.length <= maxLineas) return { lineas, escala, color };
  }
  for (const escala of escalas) {
    const lineas = partirLineas(texto, caben(ancho, escala));
    if (lineas.length <= maxLineas) return { lineas, escala, color };
  }
  const escala = escalas[escalas.length - 1];
  const max = caben(ancho, escala);
  const lineas = partirLineas(texto, max).slice(0, maxLineas);
  lineas[maxLineas - 1] = `${lineas[maxLineas - 1].slice(0, max - 3).trimEnd()}...`;
  return { lineas, escala, color };
}

interface DatosImagenSocial {
  /** Texto pequeño encima del título (p. ej. la marca en las fichas). */
  antetitulo?: string;
  titulo: string;
  /** Texto debajo del título (p. ej. el lema o las categorías). */
  subtitulo?: string;
}

/**
 * Imagen Open Graph de 1200×630: marco pixel, el logo de 64 a ×4 a la izquierda y los textos a la derecha,
 * centrados en vertical.
 */
export function imagenSocial({ antetitulo, titulo, subtitulo }: DatosImagenSocial): Uint8Array<ArrayBuffer> {
  const lienzo = new Lienzo(OG_ANCHO, OG_ALTO, FONDO);

  // Marco: borde gris de 4 px y, por dentro, una línea punteada en sombra (como `.marco` en la web).
  const m = 32, g = 4;
  lienzo.rect(m, m, OG_ANCHO - 2 * m, g, GRIS);
  lienzo.rect(m, OG_ALTO - m - g, OG_ANCHO - 2 * m, g, GRIS);
  lienzo.rect(m, m, g, OG_ALTO - 2 * m, GRIS);
  lienzo.rect(OG_ANCHO - m - g, m, g, OG_ALTO - 2 * m, GRIS);
  const p = m + g + 8;
  for (let x = p; x < OG_ANCHO - p; x += 8) {
    lienzo.rect(x, p, 4, 2, SOMBRA);
    lienzo.rect(x, OG_ALTO - p - 2, 4, 2, SOMBRA);
  }
  for (let y = p; y < OG_ALTO - p; y += 8) {
    lienzo.rect(p, y, 2, 4, SOMBRA);
    lienzo.rect(OG_ANCHO - p - 2, y, 2, 4, SOMBRA);
  }

  const escalaLogo = 4, ladoLogo = LOGO_64.length * escalaLogo;
  const xLogo = 96, yLogo = (OG_ALTO - ladoLogo) / 2;
  dibujarLogo(lienzo, LOGO_64, xLogo, yLogo, escalaLogo);

  const xTexto = xLogo + ladoLogo + 64;
  const anchoTextos = OG_ANCHO - 96 - xTexto;
  const bloques: Bloque[] = [];
  if (antetitulo) bloques.push(ajustar(antetitulo, anchoTextos, [4], 1, GRIS));
  bloques.push(ajustar(titulo, anchoTextos, [12, 10, 8, 6], 2, TINTA));
  if (subtitulo) bloques.push(ajustar(subtitulo, anchoTextos, [5, 4], 2, GRIS));

  const hueco = 32;
  const alto = bloques.reduce((total, b) => total + altoBloque(b), 0) + hueco * (bloques.length - 1);
  let y = Math.round((OG_ALTO - alto) / 2);
  for (const b of bloques) {
    b.lineas.forEach((linea, i) => {
      dibujarTexto(lienzo, linea, xTexto, y + i * (GLIFO_ALTO * b.escala + interlineado(b.escala)), b.escala, b.color);
    });
    y += altoBloque(b) + hueco;
  }
  return lienzo.png(PALETA);
}

// La marca tiene que caber en una línea a la escala del título de la portada.
if (anchoTexto(normalizar(MARCA), 12) > OG_ANCHO - 96 * 2 - LOGO_64.length * 4 - 64) {
  throw new Error("src/lib/imagen-social.ts: la marca no cabe en la imagen Open Graph");
}
