/**
 * Middleware: en las rutas servidas dinámicamente (prerender = false) resuelve
 * la sesión de Supabase desde las cookies y deja en `locals` el cliente, el
 * usuario y su perfil. En las páginas estáticas no hace nada.
 */
import { defineMiddleware } from 'astro:middleware';
import { createSupabaseServer, type Perfil } from './lib/supabase';

export const onRequest = defineMiddleware(async (context, next) => {
  context.locals.user = null;
  context.locals.perfil = null;
  context.locals.supabase = null;

  if (context.isPrerendered) return next();

  const supabase = createSupabaseServer(context.cookies, context.request);
  context.locals.supabase = supabase;

  const { data: { user } } = await supabase.auth.getUser();
  if (user) {
    context.locals.user = user;
    const { data: perfil } = await supabase
      .from('perfiles')
      .select('id, email, alias, nivel, es_admin, invitado_por, created_at')
      .eq('id', user.id)
      .maybeSingle();
    context.locals.perfil = (perfil as Perfil | null) ?? null;
  }

  return next();
});
