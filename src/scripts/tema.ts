// OsintBook · modo claro/oscuro (issue #8).
//
// Sin elección guardada manda el sistema (prefers-color-scheme), y la página funciona sin JavaScript.
// El conmutador guarda la elección en localStorage y la aplica en las siguientes visitas.
//
// Uso (ya conectado en src/layouts/Base.astro):
//   1. TEMA_INICIAL va en línea en el <head> para que no parpadee el tema contrario al cargar:
//      <script is:inline set:html={TEMA_INICIAL} />
//   2. El botón es un <button type="button" data-conmutador-tema> con una etiqueta fija («Modo oscuro»)
//      sacada de src/i18n/<idioma>.json. preparaConmutador() le pone aria-pressed="true" cuando el modo
//      oscuro está activo.

export type Tema = "claro" | "oscuro";

export const CLAVE_TEMA = "osintbook-tema";

// Debe ir en línea y ser autosuficiente (sin import), por eso es una cadena.
export const TEMA_INICIAL = `try{var t=localStorage.getItem("${CLAVE_TEMA}");if(t==="claro"||t==="oscuro")document.documentElement.dataset.tema=t}catch(e){}`;

const consultaOscuro = () => window.matchMedia("(prefers-color-scheme: dark)");

/** Tema que se ve ahora mismo: el elegido o, si no hay, el del sistema. */
export function temaActual(): Tema {
  const elegido = document.documentElement.dataset.tema;
  if (elegido === "claro" || elegido === "oscuro") return elegido;
  return consultaOscuro().matches ? "oscuro" : "claro";
}

function aplica(tema: Tema): void {
  document.documentElement.dataset.tema = tema;
  try {
    localStorage.setItem(CLAVE_TEMA, tema);
  } catch {
    // Navegación privada o almacenamiento bloqueado: el cambio vale para esta página.
  }
}

// Etiqueta fija + aria-pressed: no se cambia la etiqueta al pulsar, para que el lector de pantalla no
// anuncie una cosa distinta cada vez.
function actualizaBoton(boton: HTMLElement): void {
  boton.setAttribute("aria-pressed", String(temaActual() === "oscuro"));
}

/** Conecta los botones [data-conmutador-tema] de la página. */
export function preparaConmutador(raiz: ParentNode = document): void {
  const botones = [...raiz.querySelectorAll<HTMLElement>("[data-conmutador-tema]")];
  if (!botones.length) return;
  botones.forEach((boton) => {
    actualizaBoton(boton);
    boton.addEventListener("click", () => {
      aplica(temaActual() === "oscuro" ? "claro" : "oscuro");
      botones.forEach(actualizaBoton);
    });
  });
  // Si el sistema cambia y no hay elección guardada, el botón refleja el nuevo modo.
  consultaOscuro().addEventListener("change", () => botones.forEach(actualizaBoton));
}
