// Esquemas de contenido de OsintBook (CLAUDE.md §5). Si una ficha no cumple, el build falla.
// Las comprobaciones que cruzan colecciones (fichas en todos los idiomas, relacionadas que existen,
// antigüedad de `comprobada`) están en src/lib/validar-contenido.ts.
import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import {
  CATEGORIAS,
  DOMINIOS_PROHIBIDOS,
  ESTADOS,
  NIVELES,
  PLATAFORMAS,
  PRECIOS,
  REQUISITOS,
  RIESGOS,
  TIPOS_TUTORIAL,
} from "./lib/taxonomia";

/** URL https que no apunta a un dominio prohibido (CLAUDE.md §8). */
const enlace = z.url({ protocol: /^https$/, error: "Tiene que ser una URL https completa" }).refine(
  (url) => {
    const host = new URL(url).hostname.toLowerCase().replace(/^www\./, "");
    return !DOMINIOS_PROHIBIDOS.some((d) => host === d || host.endsWith(`.${d}`));
  },
  { error: "Dominio prohibido (webs de descargas de terceros o acortadores): enlaza la web oficial o el repo original" },
);

const sinRepetidos = <T extends z.ZodType>(item: T) =>
  z.array(item).refine((lista) => new Set(lista).size === lista.length, { error: "Hay elementos repetidos" });

const herramientas = defineCollection({
  loader: glob({ pattern: "*.yaml", base: "./src/content/herramientas" }),
  schema: z
    .strictObject({
      nombre: z.string().min(1),
      web: enlace.optional(),
      repo: enlace.optional(),
      categorias: sinRepetidos(z.enum(CATEGORIAS)).min(1).max(3),
      plataformas: sinRepetidos(z.enum(PLATAFORMAS)).min(1),
      precio: z.enum(PRECIOS),
      codigo_abierto: z.boolean(),
      licencia: z.string().min(1),
      requiere: sinRepetidos(z.enum(REQUISITOS)).default([]),
      nivel: z.enum(NIVELES),
      estado: z.enum(ESTADOS),
      riesgo: z.enum(RIESGOS),
      /** "global" o código de país ISO 3166-1 alfa-2 en mayúsculas (fuentes oficiales de un país). */
      ambito: z.union([z.literal("global"), z.string().regex(/^[A-Z]{2}$/)]).default("global"),
      ultima_version: z.string().min(1).optional(),
      comprobada: z.coerce.date(),
      instalacion: z
        .array(
          z.strictObject({
            plataforma: z.enum(PLATAFORMAS),
            comandos: z.array(z.string().min(1)).min(1),
            fuente: enlace,
          }),
        )
        .default([]),
      /** Enlaces oficiales sin comando: tienda de extensiones o apps, instalador, página de descarga (§8). */
      descargas: z
        .array(
          z.strictObject({
            plataforma: z.enum(PLATAFORMAS),
            url: enlace,
          }),
        )
        .default([]),
      tutoriales: z
        .array(
          z.strictObject({
            titulo: z.string().min(1),
            url: enlace,
            idioma: z.string().regex(/^[a-z]{2}(?:-[A-Z]{2})?$/, { error: "Código de idioma tipo es, en o pt-BR" }),
            tipo: z.enum(TIPOS_TUTORIAL),
            autor: z.string().min(1),
          }),
        )
        .default([]),
      relacionadas: sinRepetidos(reference("herramientas")).default([]),
      alternativas: sinRepetidos(reference("herramientas")).default([]),
    })
    .refine((h) => h.web || h.repo, { error: "Hace falta al menos `web` o `repo`", path: ["web"] })
    .refine((h) => h.instalacion.every((i) => h.plataformas.includes(i.plataforma)), {
      error: "Hay instrucciones de instalación para una plataforma que no está en `plataformas`",
      path: ["instalacion"],
    })
    .refine((h) => h.descargas.every((d) => h.plataformas.includes(d.plataforma)), {
      error: "Hay una descarga para una plataforma que no está en `plataformas`",
      path: ["descargas"],
    }),
});

/** Texto de una ficha en un idioma: src/content/fichas/<idioma>/<slug>.md */
const fichas = defineCollection({
  loader: glob({ pattern: "*/*.md", base: "./src/content/fichas" }),
  schema: z.strictObject({
    titulo: z.string().min(1),
    descripcion: z.string().min(50).max(155, { error: "La descripción (meta description) no puede pasar de 155 caracteres" }),
    actualizada: z.coerce.date(),
  }),
});

const paginaTexto = z.strictObject({
  titulo: z.string().min(1),
  descripcion: z.string().min(50).max(155),
  actualizada: z.coerce.date(),
  herramientas: sinRepetidos(reference("herramientas")).default([]),
});

const guias = defineCollection({
  loader: glob({ pattern: "*/*.md", base: "./src/content/guias" }),
  schema: paginaTexto.extend({ categorias: sinRepetidos(z.enum(CATEGORIAS)).min(1) }),
});

const glosario = defineCollection({
  loader: glob({ pattern: "*/*.md", base: "./src/content/glosario" }),
  schema: z.strictObject({
    termino: z.string().min(1),
    descripcion: z.string().min(20).max(155),
    actualizada: z.coerce.date(),
    relacionados: z.array(z.string()).default([]),
  }),
});

const novedades = defineCollection({
  loader: glob({ pattern: "*/*.md", base: "./src/content/novedades" }),
  schema: z.strictObject({
    titulo: z.string().min(1),
    fecha: z.coerce.date(),
    herramientas: sinRepetidos(reference("herramientas")).default([]),
  }),
});

export const collections = { herramientas, fichas, guias, glosario, novedades };

