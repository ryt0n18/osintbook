// Lighthouse CI (issue #5, CLAUDE.md §9): mínimo 95 en móvil en las cuatro categorías.
// Se ejecuta con `npm run lighthouse` después de `npm run build`. Portada y ficha (#11) en los dos idiomas;
// cuando exista el listado (#4), se añade su URL aquí.
const urls = ["/es/", "/en/", "/es/herramientas/sherlock/", "/en/tools/sherlock/"];

module.exports = {
  ci: {
    collect: {
      staticDistDir: "./dist",
      url: urls.map((ruta) => `http://localhost${ruta}`),
      numberOfRuns: 3,
      settings: {
        // Hasta F4 la web lleva noindex a propósito (no queremos que se indexe a medio hacer): esa auditoría no
        // cuenta para la nota de SEO. Quitar esta línea al publicar.
        skipAudits: ["is-crawlable"],
      },
    },
    assert: {
      assertions: Object.fromEntries(
        ["performance", "accessibility", "best-practices", "seo"].map((categoria) => [
          `categories:${categoria}`,
          ["error", { minScore: 0.95, aggregationMethod: "median-run" }],
        ]),
      ),
    },
    // Los informes se quedan en .lighthouseci/ (la CI los guarda como artefacto); nada se sube a servidores públicos.
    upload: { target: "filesystem", outputDir: ".lighthouseci" },
  },
};
