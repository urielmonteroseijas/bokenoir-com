/**
 * API del Tablón de Hipótesis:
 *   GET  /api/hipotesis?ref=<slug>  → hipótesis con estado = 'destacada' (público, sin correos)
 *   POST /api/hipotesis             → envía una hipótesis (requiere sesión de Supabase)
 */
import type { APIRoute } from 'astro';
import { createClient } from '@supabase/supabase-js';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from '../../lib/supabase';

export const prerender = false;

export const GET: APIRoute = async ({ url }) => {
  const ref = url.searchParams.get('ref')?.trim() || null;

  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    return new Response(JSON.stringify({ items: [] }), {
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }

  const sb = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data, error } = await sb.rpc('hipotesis_destacadas', { p_ref: ref });

  if (error) {
    return new Response(JSON.stringify({ items: [], error: 'unavailable' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  }

  return new Response(JSON.stringify({ items: data ?? [] }), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=45, stale-while-revalidate=120',
    },
  });
};

export const POST: APIRoute = async ({ locals, request, redirect }) => {
  const wantsJson = (request.headers.get('accept') ?? '').includes('application/json');
  const contentType = request.headers.get('content-type') ?? '';

  if (!locals.user || !locals.supabase) {
    if (wantsJson) {
      return new Response(JSON.stringify({ ok: false, error: 'auth' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      });
    }
    return redirect('/acceso?next=/hipotesis', 303);
  }

  let texto = '';
  let ref: string | null = null;
  let nextPath = '/hipotesis';

  if (contentType.includes('application/json')) {
    const body = (await request.json().catch(() => null)) as { texto?: string; ref?: string } | null;
    texto = String(body?.texto ?? '').trim().slice(0, 2000);
    ref = String(body?.ref ?? '').trim().slice(0, 120) || null;
  } else {
    const form = await request.formData();
    texto = String(form.get('texto') ?? '').trim().slice(0, 2000);
    ref = String(form.get('ref') ?? '').trim().slice(0, 120) || null;
    const rawNext = String(form.get('next') ?? '').trim();
    if (rawNext.startsWith('/') && !rawNext.startsWith('//')) nextPath = rawNext;
  }

  if (texto.length < 10) {
    if (wantsJson) {
      return new Response(JSON.stringify({ ok: false, error: 'short' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      });
    }
    return redirect(`${nextPath}${nextPath.includes('?') ? '&' : '?'}hip=error#hipotesis-caso`, 303);
  }

  const { error } = await locals.supabase.from('hipotesis').insert({
    user_id: locals.user.id,
    texto,
    ref,
  });

  if (wantsJson) {
    return new Response(JSON.stringify({ ok: !error, error: error ? 'insert' : undefined }), {
      status: error ? 500 : 201,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }

  const flag = error ? 'error' : 'ok';
  return redirect(`${nextPath}${nextPath.includes('?') ? '&' : '?'}hip=${flag}#hipotesis-caso`, 303);
};
