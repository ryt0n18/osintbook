// OsintBook · modo claro/oscuro (issue #8).
//
// Sin elección guardada manda el sistema (prefers-color-scheme), y la página funciona sin JavaScript.
// El conmutador guarda la elección en localStorage y la aplica en las siguientes visitas.
//
// Uso en el layout (cuando exista el esqueleto de Astro):
//   1. TEMA_INICIAL va en línea en el <head>, ANTES de la hoja de estilos, para que no haya parpadeo
//      del tema contrario al cargar: <script is:inline set:html={TEMA_INICIAL} />
//   2. El botón del conmutador (componente de cabecera, issue #9) es un <button type="button">
//      con el atributo data-conmutador-tema y una etiqueta fija tipo «Modo oscuro» sacada de
//      src/i18n/<idioma>.json (issue #12). Después se llama a preparaConmutador().
//      El script marca aria-pressed="true" cuando el modo oscuro está activo.

export const CLAVE_TEMA = "osintbook-tema";

// Debe ir en línea y ser autosuficiente (sin import), por eso es una cadena.
export const TEMA_INICIAL = `try{var t=localStorage.getItem("${CLAVE_TEMA}");if(t==="claro"||t==="oscuro")document.documentElement.dataset.tema=t}catch(e){}`;

const consultaOscuro = () => window.matchMedia("(prefers-color-scheme: dark)");

/** Tema que se ve ahora mismo: el elegido o, si no hay, el del sistema. */
export function temaActual() {
  const elegido = document.documentElement.dataset.tema;
  if (elegido === "claro" || elegido === "oscuro") return elegido;
  return consultaOscuro().matches ? "oscuro" : "claro";
}

function aplica(tema, guardar) {
  document.documentElement.dataset.tema = tema;
  if (guardar) {
    try {
      localStorage.setItem(CLAVE_TEMA, tema);
    } catch {
      // Navegación privada o almacenamiento bloqueado: el cambio vale para esta página.
    }
  }
}

// Etiqueta fija («Modo oscuro») + aria-pressed: no se cambia la etiqueta al pulsar, para que el
// lector de pantalla no anuncie una cosa distinta cada vez.
function actualizaBoton(boton) {
  boton.setAttribute("aria-pressed", String(temaActual() === "oscuro"));
}

/** Conecta los botones [data-conmutador-tema] de la página. */
export function preparaConmutador(raiz = document) {
  const botones = [...raiz.querySelectorAll("[data-conmutador-tema]")];
  if (!botones.length) return;
  botones.forEach((boton) => {
    actualizaBoton(boton);
    boton.addEventListener("click", () => {
      aplica(temaActual() === "oscuro" ? "claro" : "oscuro", true);
      botones.forEach(actualizaBoton);
    });
  });
  // Si el sistema cambia y no hay elección guardada, el botón refleja el nuevo modo.
  consultaOscuro().addEventListener("change", () => botones.forEach(actualizaBoton));
}
