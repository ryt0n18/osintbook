// @ts-check
import { readFileSync } from "node:fs";
import { defineConfig } from "astro/config";

// URL pública del sitio (canonical, sitemap, hreflang). Se fija por variable de entorno en el despliegue;
// en local vale la del servidor de desarrollo. El dominio propio llega en la fase F4.
const site = process.env.SITE_URL ?? "http://localhost:4321";

// Idiomas: salen de src/i18n/idiomas.json (añadir uno no requiere tocar código).
const idiomas = JSON.parse(readFileSync(new URL("./src/i18n/idiomas.json", import.meta.url), "utf-8"));

export default defineConfig({
  site,
  output: "static",
  trailingSlash: "always",
  build: { format: "directory" },
  i18n: {
    locales: idiomas.idiomas,
    defaultLocale: idiomas.porDefecto,
    // Todas las páginas llevan el idioma delante (/es/…, /en/…). La raíz «/» la resuelve src/pages/index.astro.
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
});
