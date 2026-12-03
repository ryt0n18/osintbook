// Comprobaciones que cruzan colecciones y que Zod no puede hacer solo (CLAUDE.md §5). Se ejecutan en cada
// build desde la portada (src/pages/index.astro): si algo falla, el build se para con la lista de errores.
import path from "node:path";
import { getCollection } from "astro:content";
import { IDIOMAS, MESES_AVISO_COMPROBADA, MESES_ERROR_COMPROBADA, SLUG } from "./taxonomia";

let resultado: Promise<void> | undefined;

/** Valida todo el contenido una sola vez por build. Lanza un error con todos los problemas juntos. */
export function validarContenido(): Promise<void> {
  resultado ??= validar();
  return resultado;
}

const mesesDesde = (fecha: Date, hoy = new Date()) =>
  (hoy.getFullYear() - fecha.getFullYear()) * 12 + (hoy.getMonth() - fecha.getMonth());

async function validar() {
  const errores: string[] = [];
  const avisos: string[] = [];

  const herramientas = await getCollection("herramientas");
  const fichas = await getCollection("fichas");
  const ids = new Set(herramientas.map((h) => h.id));

  const nombreArchivo = (ruta?: string) => (ruta ? path.basename(ruta).replace(/\.[^.]+$/, "") : "");

  for (const h of herramientas) {
    const archivo = nombreArchivo(h.filePath);
    if (!SLUG.test(archivo)) {
      errores.push(`${h.filePath}: el nombre del archivo tiene que ser un slug (minúsculas, números y guiones).`);
    }

    for (const idioma of IDIOMAS) {
      if (!fichas.some((f) => f.id === `${idioma}/${h.id}`)) {
        errores.push(`Herramienta «${h.id}»: falta su texto en src/content/fichas/${idioma}/${h.id}.md`);
      }
    }

    for (const campo of ["relacionadas", "alternativas"] as const) {
      for (const ref of h.data[campo]) {
        if (ref.id === h.id) errores.push(`Herramienta «${h.id}»: no puede estar en sus propias ${campo}.`);
        if (!ids.has(ref.id)) errores.push(`Herramienta «${h.id}»: ${campo} incluye «${ref.id}», que no existe.`);
      }
    }

    const meses = mesesDesde(h.data.comprobada);
    if (meses > MESES_ERROR_COMPROBADA) {
      errores.push(`Herramienta «${h.id}»: lleva ${meses} meses sin comprobarse (máximo ${MESES_ERROR_COMPROBADA}). Revísala y actualiza \`comprobada\`.`);
    } else if (meses > MESES_AVISO_COMPROBADA) {
      avisos.push(`Herramienta «${h.id}»: lleva ${meses} meses sin comprobarse.`);
    }
    if (h.data.comprobada > new Date()) {
      errores.push(`Herramienta «${h.id}»: \`comprobada\` está en el futuro.`);
    }
  }

  for (const f of fichas) {
    const [idioma, slug] = f.id.split("/");
    if (!(IDIOMAS as readonly string[]).includes(idioma)) {
      errores.push(`${f.filePath}: «${idioma}» no es un idioma publicado (${IDIOMAS.join(", ")}).`);
    }
    if (!slug || !SLUG.test(nombreArchivo(f.filePath))) {
      errores.push(`${f.filePath}: el nombre del archivo tiene que ser un slug.`);
    } else if (!ids.has(slug)) {
      errores.push(`${f.filePath}: no hay ninguna herramienta «${slug}» en src/content/herramientas/.`);
    }
  }

  for (const aviso of avisos) console.warn(`[contenido] Aviso: ${aviso}`);
  if (errores.length) {
    throw new Error(`El contenido no es válido (${errores.length} errores):\n- ${errores.join("\n- ")}`);
  }
}
