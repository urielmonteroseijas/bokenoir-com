/**
 * ¿Quién soy? — lo consulta el navegador desde páginas estáticas (navbar,
 * cronología) para pintar el estado de sesión. Nunca se cachea.
 */
import type { APIRoute } from 'astro';

export const prerender = false;

export const GET: APIRoute = async ({ locals }) => {
  const perfil = locals.perfil;
  const body = perfil
    ? { user: { alias: perfil.alias, nivel: perfil.nivel, es_admin: perfil.es_admin } }
    : { user: null };
  return new Response(JSON.stringify(body), {
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
};
