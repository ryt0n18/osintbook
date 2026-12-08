// Logo de OsintBook (issue #42): un libro cerrado con una cerradura en la portada y un ojo que mira por ella.
// Pixel art en monocromo (CLAUDE.md §9). Dos versiones del mismo dibujo:
// - LOGO_64: con tramado en el ojo y el lomo, para verlo grande (portada);
// - LOGO_32: sin tramado, para tamaños pequeños (cabecera y public/favicon.svg).
// Cada fila es una línea de píxeles: «X» tinta, «o» gris, «d» sombra y «.» fondo. Logo.astro los convierte
// en SVG en el build. Si se cambia LOGO_32, hay que regenerar también public/favicon.svg.

export type MapaLogo = readonly string[];
export type TonoLogo = "tinta" | "gris" | "sombra";

const TONOS: Record<string, TonoLogo> = { X: "tinta", o: "gris", d: "sombra" };

export const LOGO_32: MapaLogo = [
  "................................",
  "................................",
  "....XX.XXXXXXXXXXXXXXXXXXX......",
  "....XX.XXXXXXXXXXXXXXXXXXX......",
  "....XX.XXXXXXXXXXXXXXXXXXXoo....",
  "....XX.XXXXXXX....XXXXXXXX......",
  "....XX.XXXXX........XXXXXXoo....",
  "....XX.XXXX..........XXXXX......",
  "....XX.XXXX.....o.....XXXXoo....",
  "....XX.XXX...ooXXoo...XXXX......",
  "....XX.XXX..ooXXXXooo..XXXoo....",
  "....XX.XXX.oooX..XXoo..XXX......",
  "....XX.XXX.oooX..XXoo..XXXoo....",
  "....XX.XXX..ooXXXXoo...XXX......",
  "....XX.XXX....ooooo...XXXXoo....",
  "....XX.XXXX...........XXXX......",
  "....XX.XXXXX.........XXXXXoo....",
  "....XX.XXXXXX......XXXXXXX......",
  "....XX.XXXXXXX.....XXXXXXXoo....",
  "....XX.XXXXXXX.....XXXXXXX......",
  "....XX.XXXXXX......XXXXXXXoo....",
  "....XX.XXXXXX......XXXXXXX......",
  "....XX.XXXXXX......XXXXXXXoo....",
  "....XX.XXXXXX.......XXXXXX......",
  "....XX.XXXXXX.......XXXXXXoo....",
  "....XX.XXXXXXXXXXXXXXXXXXX......",
  "....XX.XXXXXXXXXXXXXXXXXXXoo....",
  "....XX.XXXXXXXXXXXXXXXXXXX......",
  "......oooooooooooooooooooooo....",
  "......oooooooooooooooooooo......",
  "................................",
  "................................",
];

export const LOGO_64: MapaLogo = [
  "................................................................",
  "................................................................",
  "................................................................",
  "................................................................",
  "........XXoX.XoXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.............",
  "........XoXo.oXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.............",
  "........XXoX.XoXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXooooo........",
  "........XoXo.oXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.............",
  "........XXoX.XoXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXooooo........",
  "........XoXo.oXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.............",
  "........XXoX.XoXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXooooo........",
  "........XoXo.oXXXXXXXXXXXXX..........XXXXXXXXXXXXXX.............",
  "........XXoX.XoXXXXXXXXXX..............XXXXXXXXXXXXooooo........",
  "........XoXo.oXXXXXXXXXX.................XXXXXXXXXX.............",
  "........XXoX.XoXXXXXXXX...................XXXXXXXXXooooo........",
  "........XoXo.oXXXXXXXX.........d.d.........XXXXXXXX.............",
  "........XXoX.XoXXXXXX.......d.d.d.d.d......XXXXXXXXooooo........",
  "........XoXo.oXXXXXXX......d.odododd.d......XXXXXXX.............",
  "........XXoX.XoXXXXX......ddodododododd.....XXXXXXXooooo........",
  "........XoXo.oXXXXXX...d.ododoXoXoXododd.....XXXXXX.............",
  "........XXoX.XoXXXXX..d.odoooXXXXXoXooodd....XXXXXXooooo........",
  "........XoXo.oXXXXX....odoooXXX..XXoXooodo...XXXXXX.............",
  "........XXoX.XoXXXX...oooooXoX...XXXooooood..XXXXXXooooo........",
  "........XoXo.oXXXXX..oooooooXX.....XXooooood.XXXXXX.............",
  "........XXoX.XoXXXX.d.oooooXoX.....Xooooooo..XXXXXXooooo........",
  "........XoXo.oXXXXX..d.oooooXXX...XXXooooo...XXXXXX.............",
  "........XXoX.XoXXXXX..d.odoooXXXXXXXooodo.d..XXXXXXooooo........",
  "........XoXo.oXXXXXX...d.ododoXoXoXododo.d...XXXXXX.............",
  "........XXoX.XoXXXXX....d.ododoXoXododd......XXXXXXooooo........",
  "........XoXo.oXXXXXXX....d.ddodododo.d......XXXXXXX.............",
  "........XXoX.XoXXXXXX.......d.d.d.d.d.......XXXXXXXooooo........",
  "........XoXo.oXXXXXXXX.......d.d.d.d.......XXXXXXXX.............",
  "........XXoX.XoXXXXXXXX...................XXXXXXXXXooooo........",
  "........XoXo.oXXXXXXXXXX.................XXXXXXXXXX.............",
  "........XXoX.XoXXXXXXXXXX...............XXXXXXXXXXXooooo........",
  "........XoXo.oXXXXXXXXXXXXX...........XXXXXXXXXXXXX.............",
  "........XXoX.XoXXXXXXXXXXXXX.........XXXXXXXXXXXXXXooooo........",
  "........XoXo.oXXXXXXXXXXXXX..........XXXXXXXXXXXXXX.............",
  "........XXoX.XoXXXXXXXXXXXX..........XXXXXXXXXXXXXXooooo........",
  "........XoXo.oXXXXXXXXXXXXX...........XXXXXXXXXXXXX.............",
  "........XXoX.XoXXXXXXXXXXXX...........XXXXXXXXXXXXXooooo........",
  "........XoXo.oXXXXXXXXXXXXX...........XXXXXXXXXXXXX.............",
  "........XXoX.XoXXXXXXXXXXX............XXXXXXXXXXXXXooooo........",
  "........XoXo.oXXXXXXXXXXXX............XXXXXXXXXXXXX.............",
  "........XXoX.XoXXXXXXXXXXX.............XXXXXXXXXXXXooooo........",
  "........XoXo.oXXXXXXXXXXXX.............XXXXXXXXXXXX.............",
  "........XXoX.XoXXXXXXXXXXX.............XXXXXXXXXXXXooooo........",
  "........XoXo.oXXXXXXXXXXX..............XXXXXXXXXXXX.............",
  "........XXoX.XoXXXXXXXXXX..............XXXXXXXXXXXXooooo........",
  "........XoXo.oXXXXXXXXXXX...............XXXXXXXXXXX.............",
  "........XXoX.XoXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXooooo........",
  "........XoXo.oXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.............",
  "........XXoX.XoXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXooooo........",
  "........XoXo.oXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.............",
  "........XXoX.XoXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXooooo........",
  "........XoXo.oXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.............",
  ".............ooooooooooooooooooooooooooooooooooooooooooo........",
  ".............oooooooooooooooooooooooooooooooooooooo.............",
  ".............ooooooooooooooooooooooooooooooooooooooooooo........",
  ".............oooooooooooooooooooooooooooooooooooooo.............",
  "................................................................",
  "................................................................",
  "................................................................",
  "................................................................",
];

/**
 * Trazados SVG de un mapa del logo, uno por tono: un rectángulo por cada tramo horizontal de píxeles del
 * mismo tono, para que pese poco. El fondo no se traza (lo pinta el componente).
 */
export function trazadosLogo(mapa: MapaLogo): Record<TonoLogo, string> {
  const trazados: Record<TonoLogo, string[]> = { tinta: [], gris: [], sombra: [] };
  mapa.forEach((fila, y) => {
    for (const tramo of fila.matchAll(/X+|o+|d+/g)) {
      const ancho = tramo[0].length;
      trazados[TONOS[tramo[0][0]]].push(`M${tramo.index} ${y}h${ancho}v1h-${ancho}z`);
    }
  });
  return { tinta: trazados.tinta.join(""), gris: trazados.gris.join(""), sombra: trazados.sombra.join("") };
}

// Comprobación en el build: los mapas son cuadrados y solo usan los caracteres de los tonos.
for (const [nombre, mapa] of Object.entries({ LOGO_32, LOGO_64 })) {
  const lado = mapa.length;
  if (mapa.some((fila) => fila.length !== lado || !/^[Xod.]+$/.test(fila))) {
    throw new Error(`src/lib/logo.ts: ${nombre} no es un mapa de ${lado}×${lado} con «X», «o», «d» y «.»`);
  }
}
