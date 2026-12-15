// /apple-touch-icon.png (issue #44): el icono de iOS al guardar la web en la pantalla de inicio. Se genera en
// el build desde el logo (src/lib/imagen-social.ts), así que sigue al logo si cambia.
import type { APIRoute } from "astro";
import { iconoApple } from "../lib/imagen-social";

export const GET: APIRoute = () => new Response(iconoApple(), { headers: { "Content-Type": "image/png" } });
