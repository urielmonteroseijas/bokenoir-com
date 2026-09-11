/**
 * Clientes de Supabase.
 *   - createSupabaseServer: para rutas SSR y middleware (sesión por cookies).
 *   - createSupabaseAdmin:  con la clave de servicio; SOLO en servidor,
 *                           para operaciones de administración.
 *   - En el navegador se usa createBrowserClient de @supabase/ssr
 *     directamente en los scripts de las páginas (ver /acceso).
 */
import { createClient } from '@supabase/supabase-js';
import { createServerClient, parseCookieHeader, type CookieOptions } from '@supabase/ssr';
import type { AstroCookies } from 'astro';

export const SUPABASE_URL = import.meta.env.PUBLIC_SUPABASE_URL as string;
export const SUPABASE_ANON_KEY = import.meta.env.PUBLIC_SUPABASE_ANON_KEY as string;

export type Nivel = 'visitante' | 'iniciado' | 'complice' | 'cronista';

export const NIVEL_RANK: Record<Nivel, number> = { visitante: 0, iniciado: 1, complice: 2, cronista: 3 };
export const NIVEL_LABEL: Record<Nivel, string> = {
  visitante: 'Visitante',
  iniciado: 'Iniciado',
  complice: 'Cómplice',
  cronista: 'Cronista',
};

export interface Perfil {
  id: string;
  email: string;
  alias: string | null;
  nivel: Exclude<Nivel, 'visitante'>;
  es_admin: boolean;
  invitado_por: string | null;
  created_at: string;
}

export function createSupabaseServer(cookies: AstroCookies, request: Request) {
  return createServerClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    cookies: {
      getAll() {
        return parseCookieHeader(request.headers.get('Cookie') ?? '').map(c => ({
          name: c.name,
          value: c.value ?? '',
        }));
      },
      setAll(cookiesToSet: { name: string; value: string; options: CookieOptions }[]) {
        cookiesToSet.forEach(({ name, value, options }) => {
          cookies.set(name, value, { ...options, path: '/' } as any);
        });
      },
    },
  });
}

export function createSupabaseAdmin() {
  const key = import.meta.env.SUPABASE_SERVICE_ROLE_KEY as string | undefined;
  if (!key) throw new Error('Falta SUPABASE_SERVICE_ROLE_KEY en el entorno del servidor.');
  return createClient(SUPABASE_URL, key, { auth: { persistSession: false, autoRefreshToken: false } });
}

export function nivelSuficiente(nivel: Nivel, requerido: Nivel): boolean {
  return NIVEL_RANK[nivel] >= NIVEL_RANK[requerido];
}
