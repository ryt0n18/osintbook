// Datos del panel interno y TEMPORAL del proyecto: /panel.json (public/panel/index.html los pinta en /panel/).
// Se recalcula en cada build a partir del contenido del repo, así que en workers.dev siempre refleja `main`.
// Va como JSON, y no como página .astro, para quedar fuera de la web: sin textos de interfaz (§4), sin indexar y
// fuera del buscador. Se borra, junto con public/panel/, antes de publicar la web (F4).
import { existsSync, readFileSync } from "node:fs";
import { getCollection } from "astro:content";

/**
 * Objetivo aproximado (2026-12-14): todas las herramientas aptas que conocemos.
 * 213 fichas + ~255 de la criba de OSINT Framework (284 pendientes, quitando las que se caerán al investigarlas)
 * + ~1.850 de la reserva de colecciones (2.150 vivas, sin las ~180 que son listas, blogs o guías ni otras ~120 no aptas).
 */
const OBJETIVO = 2300;
const RUTA_CSV = "docs/investigacion/osint-framework.csv";
const RUTA_COLECCIONES = "docs/investigacion/colecciones.csv";

/** CSV sencillo con comillas dobles (el de la criba de OSINT Framework). */
function leerCsv(texto: string): Record<string, string>[] {
  const filas: string[][] = [];
  let fila: string[] = [];
  let campo = "";
  let comillas = false;
  for (let i = 0; i < texto.length; i++) {
    const c = texto[i];
    if (comillas) {
      if (c === '"' && texto[i + 1] === '"') {
        campo += '"';
        i++;
      } else if (c === '"') comillas = false;
      else campo += c;
    } else if (c === '"') comillas = true;
    else if (c === ",") {
      fila.push(campo);
      campo = "";
    } else if (c === "\n") {
      fila.push(campo);
      filas.push(fila);
      fila = [];
      campo = "";
    } else if (c !== "\r") campo += c;
  }
  if (campo || fila.length) {
    fila.push(campo);
    filas.push(fila);
  }
  const [cabecera = [], ...resto] = filas;
  return resto.map((f) => Object.fromEntries(cabecera.map((k, i) => [k, f[i] ?? ""])));
}

const normaliza = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[^a-z0-9]/g, "");

/** Lo que identifica una web: el dominio sin www, o usuario/repo en GitHub. */
function huella(url?: string): string {
  if (!url) return "";
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\./, "");
    return host === "github.com" ? `github.com/${u.pathname.split("/").slice(1, 3).join("/")}`.toLowerCase() : host;
  } catch {
    return "";
  }
}

function contar(valores: string[]): [string, number][] {
  const m = new Map<string, number>();
  for (const v of valores) m.set(v, (m.get(v) ?? 0) + 1);
  return [...m.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

export async function GET() {
  const herramientas = await getCollection("herramientas");
  const fichas = await getCollection("fichas");
  const [guias, glosario, novedades] = await Promise.all([
    getCollection("guias"),
    getCollection("glosario"),
    getCollection("novedades"),
  ]);
  type H = (typeof herramientas)[number];
  const nombres = (hs: H[]) => hs.map((h) => h.data.nombre).sort((a, b) => a.localeCompare(b, "es"));

  const idiomas = (slug: string) => fichas.filter((f) => f.id.endsWith(`/${slug}`)).map((f) => f.id.split("/")[0]);
  const incompletas = herramientas.filter((h) => !["es", "en"].every((i) => idiomas(h.id).includes(i)));

  // Criba de OSINT Framework: candidatas que aún no tienen ficha (cruce aproximado por nombre y web).
  const criba = existsSync(RUTA_CSV) ? leerCsv(readFileSync(RUTA_CSV, "utf8")) : [];
  const nombresHechos = new Set(herramientas.map((h) => normaliza(h.data.nombre)));
  const huellasHechas = new Set(herramientas.flatMap((h) => [huella(h.data.web), huella(h.data.repo)]).filter(Boolean));
  const candidatas = criba.filter((c) => c.estado === "candidata");
  const pendientes = candidatas.filter((c) => !nombresHechos.has(normaliza(c.nombre)) && !huellasHechas.has(huella(c.url)));

  // Reserva: herramientas de otras colecciones (awesome-osint, cipher387, Bellingcat) que no están ni en la criba ni fichadas.
  const reserva = existsSync(RUTA_COLECCIONES) ? leerCsv(readFileSync(RUTA_COLECCIONES, "utf8")) : [];
  const reservaPendiente = reserva.filter(
    (c) => c.estado === "pendiente" && !nombresHechos.has(normaliza(c.nombre)) && !huellasHechas.has(huella(c.url)),
  );
  const fuentesReserva = [...new Set(reserva.flatMap((c) => c.fuentes.split(" ")))].sort();

  const hoy = Date.now();
  const dias = (d: Date) => Math.floor((hoy - d.getTime()) / 86_400_000);
  const porFecha = [...herramientas].sort((a, b) => a.data.comprobada.getTime() - b.data.comprobada.getTime());
  const ignorados = existsSync(".lycheeignore")
    ? readFileSync(".lycheeignore", "utf8")
        .split("\n")
        .filter((l) => l.trim() && !l.startsWith("#")).length
    : 0;

  const datos = {
    generado: new Date().toISOString(),
    objetivo: OBJETIVO,
    total: herramientas.length,
    incompletas: nombres(incompletas),
    contenido: { guias: guias.length, glosario: glosario.length, novedades: novedades.length },
    criba: {
      disponible: criba.length > 0,
      candidatas: candidatas.length,
      pendientes: pendientes.length,
      porPrioridad: ["alta", "media", "baja"].map((p) => ({
        prioridad: p,
        total: candidatas.filter((c) => c.prioridad === p).length,
        pendientes: pendientes.filter((c) => c.prioridad === p).map((c) => c.nombre),
      })),
      enDuda: criba.filter((c) => c.estado === "revisar").map((c) => c.nombre),
    },
    reserva: {
      disponible: reserva.length > 0,
      total: reserva.length,
      pendientes: reservaPendiente.length,
      fuentes: fuentesReserva.map((f) => ({ fuente: f, total: reserva.filter((c) => c.fuentes.split(" ").includes(f)).length })),
      // Las que salen en varias colecciones a la vez: las más conocidas, por donde conviene empezar.
      enVarias: reservaPendiente
        .filter((c) => Number(c.n_fuentes) > 1 && !["caida", "archivada"].includes(c.revision ?? ""))
        .map((c) => c.nombre),
      // Revisión automática: si la web responde, si el repo está archivado o lleva más de 2 años parado.
      porRevision: contar(reservaPendiente.map((c) => c.revision || "sin revisar")),
      avisoEtica: reservaPendiente.filter((c) => c.aviso === "revisar-etica").length,
    },
    reparto: {
      categoria: contar(herramientas.flatMap((h) => h.data.categorias)),
      estado: contar(herramientas.map((h) => h.data.estado)),
      precio: contar(herramientas.map((h) => h.data.precio)),
      nivel: contar(herramientas.map((h) => h.data.nivel)),
      plataforma: contar(herramientas.flatMap((h) => h.data.plataformas)),
    },
    codigoAbierto: herramientas.filter((h) => h.data.codigo_abierto).length,
    piden: {
      cuenta: herramientas.filter((h) => h.data.requiere.includes("cuenta")).length,
      api: herramientas.filter((h) => h.data.requiere.includes("api")).length,
    },
    // Ritmo: fichas por fecha de comprobación (en la práctica, el día en que se hicieron o revisaron).
    porDia: contar(herramientas.map((h) => h.data.comprobada.toISOString().slice(0, 10))).sort((a, b) => a[0].localeCompare(b[0])),
    tutoriales: herramientas.reduce((n, h) => n + h.data.tutoriales.length, 0),
    calidad: {
      sinTutoriales: nombres(herramientas.filter((h) => h.data.tutoriales.length === 0)),
      sinTutorialEs: herramientas.filter((h) => !h.data.tutoriales.some((t) => t.idioma === "es")).length,
      porComprobar: nombres(herramientas.filter((h) => dias(h.data.comprobada) > 90)),
      masAntigua: porFecha[0]
        ? { nombre: porFecha[0].data.nombre, fecha: porFecha[0].data.comprobada.toISOString().slice(0, 10) }
        : null,
      noActivas: herramientas
        .filter((h) => h.data.estado !== "activa")
        .map((h) => ({ nombre: h.data.nombre, estado: h.data.estado }))
        .sort((a, b) => a.nombre.localeCompare(b.nombre, "es")),
      ignorados,
    },
  };

  return new Response(JSON.stringify(datos), { headers: { "Content-Type": "application/json; charset=utf-8" } });
}
