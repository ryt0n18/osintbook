// Logo de OsintBook (issue #42): un libro de tapa dura (marco en la tapa, lomo con nervios, hojas y
// contratapa a la vista) con una cerradura en la portada y un ojo que mira por ella.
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
  "....XdXXXXXXXXXXXXXXXXXXXX......",
  "...oXdXXXXXXXXXXXXXXXXXXXXddX...",
  "...oXdXXooooooooooooooooXXooX...",
  "...oXdXXoXXXXXXXXXXXXXXoXXddX...",
  "...dddXXoXXXX.....XXXXXoXXooX...",
  "...oXdXXoXXX........XXXoXXddX...",
  "...oXdXXoXX..........XXoXXooX...",
  "...oXdXXoX...ooooo...XXoXXddX...",
  "...dddXXoX..ooXXXXoo..XoXXooX...",
  "...oXdXXoX.ooXX.XXooo.XoXXddX...",
  "...oXdXXoX.ooXX..Xooo.XoXXooX...",
  "...oXdXXoX..ooXXXXoo..XoXXddX...",
  "...oXdXXoX...ooooo...XXoXXooX...",
  "...oXdXXoXX..........XXoXXddX...",
  "...oXdXXoXXX........XXXoXXooX...",
  "...oXdXXoXXXX.....XXXXXoXXddX...",
  "...oXdXXoXXXX.....XXXXXoXXooX...",
  "...oXdXXoXXXX......XXXXoXXddX...",
  "...dddXXoXXXX......XXXXoXXooX...",
  "...oXdXXoXXXX......XXXXoXXddX...",
  "...oXdXXoXXX.......XXXXoXXooX...",
  "...oXdXXoXXX.......XXXXoXXddX...",
  "...dddXXoXXXXXXXXXXXXXXoXXooX...",
  "...oXdXXooooooooooooooooXXddX...",
  "...oXdXXXXXXXXXXXXXXXXXXXXooX...",
  "...oXdXXXXXXXXXXXXXXXXXXXXddX...",
  "....Xd.oooooooooooooooooooooX...",
  ".......XXXXXXXXXXXXXXXXXXXXXX...",
  "................................",
  "................................",
];

export const LOGO_64: MapaLogo = [
  "................................................................",
  "................................................................",
  "................................................................",
  "............XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.............",
  ".......XXXodXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.............",
  "......oXXXXdXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXdddd.........",
  "......oXXXodXXXoooooooooooooooooooooooooooooooooXXXooooX........",
  "......oXXXXdXXXoXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXoXXXddddX........",
  "......oXXXodXXXoXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXoXXXooooX........",
  "......oXXXXdXXXoXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXoXXXddddX........",
  "......oXXXodXXXoXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXoXXXooooX........",
  "......XXXXXXXXXoXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXoXXXddddX........",
  "......ddddddXXXoXXXXXXXXXXX.........XXXXXXXXXXXoXXXooooX........",
  "......oXXXXdXXXoXXXXXXXXX.............XXXXXXXXXoXXXddddX........",
  "......oXXXodXXXoXXXXXXXX...............XXXXXXXXoXXXooooX........",
  "......oXXXXdXXXoXXXXXXX.................XXXXXXXoXXXddddX........",
  "......oXXXodXXXoXXXXXX......d.d.d.d......XXXXXXoXXXooooX........",
  "......oXXXXdXXXoXXXXX......d.ddodd.d......XXXXXoXXXddddX........",
  "......oXXXodXXXoXXXXX.....ddododododd.....XXXXXoXXXooooX........",
  "......XXXXXXXXXoXXXX...d.ododoXoXododo.d...XXXXoXXXddddX........",
  "......ddddddXXXoXXXX..d.odoooXXXXXooodo.d..XXXXoXXXooooX........",
  "......oXXXXdXXXoXXXX.d.odoooXXXXXXXooodo.d.XXXXoXXXddddX........",
  "......oXXXodXXXoXXX...oooooXXX..XXXXooooo...XXXoXXXooooX........",
  "......oXXXXdXXXoXXX..oooooooX.....Xooooooo..XXXoXXXddddX........",
  "......oXXXodXXXoXXX.dooooooXX.....XXooooood.XXXoXXXooooX........",
  "......oXXXXdXXXoXXX..ddoooooXX...XXooooodd..XXXoXXXddddX........",
  "......oXXXodXXXoXXXX..ddoooXoXXXXXoXooodd..XXXXoXXXooooX........",
  "......oXXXXdXXXoXXXX...ddodoXoXXXoXododd...XXXXoXXXddddX........",
  "......oXXXodXXXoXXXX....ddodoXoXoXododd....XXXXoXXXooooX........",
  "......oXXXXdXXXoXXXXX....d.ododododo.d....XXXXXoXXXddddX........",
  "......oXXXodXXXoXXXXX.....d.d.odo.d.d.....XXXXXoXXXooooX........",
  "......oXXXXdXXXoXXXXXX.......d.d.d.......XXXXXXoXXXddddX........",
  "......oXXXodXXXoXXXXXXX.................XXXXXXXoXXXooooX........",
  "......oXXXXdXXXoXXXXXXXX...............XXXXXXXXoXXXddddX........",
  "......oXXXodXXXoXXXXXXXXX.............XXXXXXXXXoXXXooooX........",
  "......oXXXXdXXXoXXXXXXXXXXX.........XXXXXXXXXXXoXXXddddX........",
  "......oXXXodXXXoXXXXXXXXXX...........XXXXXXXXXXoXXXooooX........",
  "......oXXXXdXXXoXXXXXXXXXX...........XXXXXXXXXXoXXXddddX........",
  "......oXXXodXXXoXXXXXXXXXX...........XXXXXXXXXXoXXXooooX........",
  "......oXXXXdXXXoXXXXXXXXXX...........XXXXXXXXXXoXXXddddX........",
  "......XXXXXXXXXoXXXXXXXXXX...........XXXXXXXXXXoXXXooooX........",
  "......ddddddXXXoXXXXXXXXX.............XXXXXXXXXoXXXddddX........",
  "......oXXXodXXXoXXXXXXXXX.............XXXXXXXXXoXXXooooX........",
  "......oXXXXdXXXoXXXXXXXXX.............XXXXXXXXXoXXXddddX........",
  "......oXXXodXXXoXXXXXXXXX.............XXXXXXXXXoXXXooooX........",
  "......oXXXXdXXXoXXXXXXXXX.............XXXXXXXXXoXXXddddX........",
  "......oXXXodXXXoXXXXXXXX...............XXXXXXXXoXXXooooX........",
  "......oXXXXdXXXoXXXXXXXX...............XXXXXXXXoXXXddddX........",
  "......XXXXXXXXXoXXXXXXXX...............XXXXXXXXoXXXooooX........",
  "......ddddddXXXoXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXoXXXddddX........",
  "......oXXXodXXXoXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXoXXXooooX........",
  "......oXXXXdXXXoooooooooooooooooooooooooooooooooXXXddddX........",
  "......oXXXodXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXooooX........",
  "......oXXXXdXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXddddX........",
  "......oXXXodXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXooooX........",
  "......oXXXXd.ddddddddddddddddddddddddddddddddddddddddddX........",
  ".......XXXod.ooooooooooooooooooooooooooooooooooooooooooX........",
  ".............XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX........",
  ".............XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX........",
  "................................................................",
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
