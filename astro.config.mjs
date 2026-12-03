// @ts-check
import { defineConfig } from "astro/config";

// URL pública del sitio (canonical, sitemap, hreflang). Se fija por variable de entorno en el despliegue;
// en local vale la del servidor de desarrollo. El dominio propio llega en la fase F4.
const site = process.env.SITE_URL ?? "http://localhost:4321";

export default defineConfig({
  site,
  output: "static",
  trailingSlash: "always",
  build: { format: "directory" },
});
