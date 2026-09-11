/**
 * Callback de autenticación: intercambia el código (PKCE) o el token del
 * enlace por una sesión en cookies y redirige al destino.
 */
import type { APIRoute } from 'astro';
import { createSupabaseServer } from '../../lib/supabase';

export const prerender = false;

export const GET: APIRoute = async ({ url, cookies, request, redirect }) => {
  const nextParam = url.searchParams.get('next') ?? '/archivo';
  const next = nextParam.startsWith('/') && !nextParam.startsWith('//') ? nextParam : '/archivo';
  const supabase = createSupabaseServer(cookies, request);

  const code = url.searchParams.get('code');
  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return redirect(next, 303);
  }

  const tokenHash = url.searchParams.get('token_hash');
  const type = url.searchParams.get('type');
  if (tokenHash && type) {
    const { error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type: type as any });
    if (!error) return redirect(next, 303);
  }

  return redirect('/acceso?error=enlace', 303);
};
