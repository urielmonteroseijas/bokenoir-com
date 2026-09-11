/**
 * Registro de actividad del lector (para la progresión Iniciado → Cómplice).
 * POST JSON { tipo, ref }. Sin sesión, se ignora en silencio.
 */
import type { APIRoute } from 'astro';

export const prerender = false;

const TIPOS = new Set(['expediente_abierto', 'lectura_abierta', 'resena_vista', 'video_visto', 'noticia_leida']);

export const POST: APIRoute = async ({ locals, request }) => {
  if (!locals.user || !locals.supabase) return new Response(null, { status: 204 });
  let payload: { tipo?: string; ref?: string } = {};
  try { payload = await request.json(); } catch { return new Response(null, { status: 400 }); }
  const tipo = String(payload.tipo ?? '');
  const ref = String(payload.ref ?? '').slice(0, 120);
  if (!TIPOS.has(tipo) || !ref) return new Response(null, { status: 400 });
  await locals.supabase.from('eventos').insert({ user_id: locals.user.id, tipo, ref });
  return new Response(null, { status: 204 });
};
