// Interruptor único de anuncios (CLAUDE.md §10). Apagados hasta que se decida en docs/PLAN.md (fase F4).
//
// Con `false`, <AdSlot> solo reserva el hueco (para que la página no salte cuando lleguen los anuncios) y no
// carga ningún script ni hace ninguna petición a terceros.
// Encenderlos no es cosa de un PR de diseño: hace falta la decisión del plan, el proveedor configurado y la
// CMP. Por eso AdSlot hace fallar el build si se pone a `true` antes de que exista ese proveedor.
export const ANUNCIOS_ACTIVOS = false;
