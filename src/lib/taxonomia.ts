// Taxonomía de OsintBook: slugs fijos (CLAUDE.md §5.3). Se amplía solo con un PR de normas que cambie
// también CLAUDE.md. Los nombres visibles de cada slug van en src/i18n/<idioma>.json.
import idiomas from "../i18n/idiomas.json";

export const CATEGORIAS = [
  "personas-usuarios",
  "correos",
  "telefonos",
  "redes-sociales",
  "dominios-dns",
  "ip-infraestructura",
  "imagenes-video",
  "geolocalizacion",
  "mapas-satelite",
  "empresas-finanzas",
  "transporte",
  "criptomonedas",
  "filtraciones-brechas",
  "archivo-web",
  "documentos-metadatos",
  "dark-web",
  "frameworks-automatizacion",
  "wifi-radio",
  "codigo-fuente",
  "noticias-desinformacion",
  "gobierno-registros",
  "buscadores",
  "navegacion-opsec",
  "inteligencia-amenazas",
  "analisis-visualizacion",
  "utilidades",
] as const;

export const PLATAFORMAS = [
  "web",
  "windows",
  "macos",
  "linux",
  "android",
  "ios",
  "extension",
  "cli",
  "docker",
  "distro",
  "hardware",
] as const;

export const PRECIOS = ["gratis", "freemium", "pago"] as const;
export const REQUISITOS = ["cuenta", "api", "hardware", "tor"] as const;
export const NIVELES = ["principiante", "intermedio", "avanzado"] as const;
export const ESTADOS = ["activa", "sin-mantener", "desaparecida"] as const;
export const RIESGOS = ["bajo", "medio", "alto"] as const;
export const TIPOS_TUTORIAL = ["video", "texto", "curso"] as const;

/** Idiomas publicados (src/i18n/idiomas.json). Cada herramienta necesita su ficha en todos ellos. */
export const IDIOMAS: readonly string[] = idiomas.idiomas;

/**
 * Dominios que nunca se enlazan (CLAUDE.md §8): webs de descargas de terceros, acortadores y similares.
 * Se comprueba el dominio y sus subdominios.
 */
export const DOMINIOS_PROHIBIDOS = [
  // Descargas de terceros
  "softonic.com",
  "uptodown.com",
  "filehorse.com",
  "malavida.com",
  "filehippo.com",
  "download.cnet.com",
  "softpedia.com",
  "apkpure.com",
  "apkmirror.com",
  "mediafire.com",
  // Acortadores
  "bit.ly",
  "tinyurl.com",
  "t.co",
  "goo.gl",
  "ow.ly",
  "is.gd",
  "cutt.ly",
  "rebrand.ly",
  "shorturl.at",
  "t.ly",
] as const;

/** Meses sin comprobar a partir de los que avisa el build, y a partir de los que falla. */
export const MESES_AVISO_COMPROBADA = 12;
export const MESES_ERROR_COMPROBADA = 18;

/** Formato de los slugs y nombres de archivo: minúsculas, números y guiones. */
export const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
