// Ningún texto visible se escribe a mano en una plantilla (CLAUDE.md §4, issue #12): todo sale de
// src/i18n/<idioma>.json con t(). Esta comprobación recorre los .astro de src/ en cada build y para el build
// si encuentra texto con letras escrito tal cual, ya sea entre etiquetas o en atributos que se leen o se
// oyen (aria-label, title, alt, placeholder…). Se ejecuta desde la raíz «/» (src/pages/index.astro).
//
// Es un analizador sencillo, no el compilador de Astro: ignora el frontmatter, los <script>, los <style> y
// los comentarios, y entra en las expresiones {…} para mirar el marcado que haya dentro
// ({cond && <li>Texto</li>}). No ve cadenas sueltas dentro del código ({cond ? "Sí" : "No"}): para eso
// está la revisión del PR.
import { readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";

/** Lo único que se admite tal cual: la marca, que no se traduce. */
const PERMITIDOS = ["OsintBook", "OSINT", "BOOK"];

/** Atributos cuyo valor ve o escucha el usuario. Con valor literal ("…") son texto de interfaz. */
const ATRIBUTOS_VISIBLES = new Set([
  "aria-label",
  "aria-description",
  "aria-placeholder",
  "aria-roledescription",
  "aria-valuetext",
  "title",
  "alt",
  "placeholder",
  "label",
]);

/** Elementos HTML sin etiqueta de cierre. */
const VACIOS = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);

const LETRA = /\p{L}/u;

function listaAstro(carpeta: string): string[] {
  return readdirSync(carpeta, { withFileTypes: true }).flatMap((entrada) => {
    const ruta = join(carpeta, entrada.name);
    if (entrada.isDirectory()) return entrada.name === "content" ? [] : listaAstro(ruta);
    return entrada.name.endsWith(".astro") ? [ruta] : [];
  });
}

/** Cambia un trozo por espacios (conservando los saltos de línea) para no mover los números de línea. */
const blanquea = (trozo: string) => trozo.replace(/[^\n]/g, " ");

function soloPlantilla(fuente: string): string {
  let texto = fuente;
  const frontmatter = /^\s*---\r?\n[\s\S]*?\r?\n---/.exec(texto);
  if (frontmatter) texto = blanquea(frontmatter[0]) + texto.slice(frontmatter[0].length);
  return texto
    .replace(/<!--[\s\S]*?-->/g, blanquea)
    .replace(/<script\b(?:[^>]*\/>|[\s\S]*?<\/script>)/gi, blanquea)
    .replace(/<style\b[\s\S]*?<\/style>/gi, blanquea);
}

interface Hallazgo {
  posicion: number;
  texto: string;
}

/** Texto entre etiquetas y valores literales de atributos visibles, también dentro de expresiones {…}. */
function buscaTextos(plantilla: string): Hallazgo[] {
  const hallazgos: Hallazgo[] = [];
  let i = 0;

  const saltaCadena = (comilla: string) => {
    i++;
    while (i < plantilla.length && plantilla[i] !== comilla) i += plantilla[i] === "\\" ? 2 : 1;
    i++;
  };

  // Lee una etiqueta desde «<» hasta su «>», sin cortarse en «>» dentro de comillas o de {…}.
  // Devuelve si abre un elemento (no es de cierre, ni vacío, ni se cierra sola) y si es de cierre.
  const leeEtiqueta = (): { abre: boolean; cierra: boolean } => {
    const inicio = i;
    const cierra = plantilla[i + 1] === "/";
    const nombre = /^<\/?([\w.:-]*)/.exec(plantilla.slice(i))?.[1].toLowerCase() ?? "";
    let llaves = 0;
    i++;
    while (i < plantilla.length) {
      const c = plantilla[i];
      if (llaves === 0 && (c === '"' || c === "'")) {
        const valor = plantilla.slice(i + 1, plantilla.indexOf(c, i + 1));
        const atributo = /([\w:-]+)\s*=\s*$/.exec(plantilla.slice(inicio, i))?.[1].toLowerCase();
        if (atributo && ATRIBUTOS_VISIBLES.has(atributo)) hallazgos.push({ posicion: i + 1, texto: valor });
        saltaCadena(c);
        continue;
      }
      if (llaves > 0 && (c === '"' || c === "'" || c === "`")) {
        saltaCadena(c);
        continue;
      }
      if (c === "{") llaves++;
      else if (c === "}") llaves--;
      else if (c === ">" && llaves === 0) break;
      i++;
    }
    const sola = plantilla[i - 1] === "/";
    i++;
    return { abre: !cierra && !sola && !VACIOS.has(nombre), cierra };
  };

  const esEtiqueta = (pos: number) => plantilla[pos] === "<" && /[A-Za-z/>!]/.test(plantilla[pos + 1] ?? "");

  // Marcado: acumula texto hasta una etiqueta o una expresión. `profundidad` = elementos abiertos dentro de
  // una expresión (para saber cuándo vuelve el código); en la plantilla principal no se usa.
  const marcado = (dentroDeExpresion: boolean) => {
    let profundidad = 0;
    let texto = "";
    let inicioTexto = i;
    const guarda = () => {
      if (texto.trim()) hallazgos.push({ posicion: inicioTexto, texto });
      texto = "";
    };
    while (i < plantilla.length) {
      if (esEtiqueta(i)) {
        guarda();
        const { abre, cierra } = leeEtiqueta();
        if (abre) profundidad++;
        if (cierra) profundidad--;
        inicioTexto = i;
        if (dentroDeExpresion && profundidad <= 0) return;
        continue;
      }
      if (plantilla[i] === "{") {
        guarda();
        expresion();
        inicioTexto = i;
        continue;
      }
      if (!texto) inicioTexto = i;
      texto += plantilla[i];
      i++;
    }
    guarda();
  };

  // Código dentro de {…}: se salta, salvo el marcado que aparezca (<li>…</li>, <>…</>).
  const expresion = () => {
    let llaves = 0;
    i++;
    while (i < plantilla.length) {
      const c = plantilla[i];
      if (c === '"' || c === "'" || c === "`") saltaCadena(c);
      else if (c === "{") {
        llaves++;
        i++;
      } else if (c === "}") {
        i++;
        if (llaves-- === 0) return;
      } else if (esEtiqueta(i) && /[(\s,?:&|=>]/.test(plantilla.slice(0, i).trimEnd().slice(-1) || "(")) marcado(true);
      else i++;
    }
  };

  marcado(false);
  return hallazgos;
}

/** Quita la marca, entidades HTML y lo que no son letras: si queda alguna letra, es texto de interfaz. */
function esTextoDeInterfaz(texto: string): boolean {
  let resto = texto.replace(/&[#\w]+;/g, " ");
  for (const palabra of PERMITIDOS) resto = resto.replaceAll(palabra, " ");
  return LETRA.test(resto);
}

/** Lista de textos escritos a mano en las plantillas, con archivo y línea. Vacía si todo está bien. */
export function comprobarTextosInterfaz(raiz = join(process.cwd(), "src")): string[] {
  return listaAstro(raiz).flatMap((archivo) => {
    const fuente = readFileSync(archivo, "utf8");
    const nombre = relative(process.cwd(), archivo).replaceAll("\\", "/");
    return buscaTextos(soloPlantilla(fuente))
      .filter((h) => esTextoDeInterfaz(h.texto))
      .map((h) => {
        const linea = fuente.slice(0, h.posicion).split("\n").length;
        return `${nombre}:${linea}: texto escrito a mano «${h.texto.trim().replace(/\s+/g, " ")}». Ponlo en src/i18n/<idioma>.json y usa t().`;
      });
  });
}
