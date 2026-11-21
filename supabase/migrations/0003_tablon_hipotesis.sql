-- ============================================================
-- 0003 · TABLÓN DE HIPÓTESIS MODERADO Y RÉPLICA EDITORIAL
-- Migración puramente aditiva sobre 0002_esquema_usuarios.sql.
--
-- Añade:
--   1. Columnas opcionales `nota_archivo` y `nota_autor` en `public.hipotesis`
--      para que Eva Hernández o el Archivo puedan dejar una réplica breve
--      desde /admin.
--   2. Función segura `public.hipotesis_destacadas(p_ref)` que expone
--      únicamente hipótesis con estado = 'destacada' junto con alias y nivel
--      del lector, sin exponer nunca correos electrónicos ni user_id.
-- ============================================================

alter table public.hipotesis
  add column if not exists nota_archivo text check (nota_archivo is null or char_length(nota_archivo) <= 600),
  add column if not exists nota_autor text check (nota_autor is null or char_length(nota_autor) <= 60);

create index if not exists hipotesis_destacadas_idx
  on public.hipotesis (estado, ref, created_at desc)
  where estado = 'destacada';

create or replace function public.hipotesis_destacadas(p_ref text default null)
returns table (
  id bigint,
  alias text,
  nivel public.nivel_acceso,
  ref text,
  texto text,
  nota_archivo text,
  nota_autor text,
  created_at timestamptz
)
language sql
stable
security definer
set search_path = public
as $$
  select
    h.id,
    coalesce(nullif(trim(p.alias), ''), 'Lector del archivo') as alias,
    p.nivel,
    h.ref,
    h.texto,
    h.nota_archivo,
    h.nota_autor,
    h.created_at
  from public.hipotesis h
  join public.perfiles p on p.id = h.user_id
  where h.estado = 'destacada'
    and (p_ref is null or lower(coalesce(h.ref, '')) = lower(p_ref))
  order by h.created_at desc
  limit 60;
$$;

grant execute on function public.hipotesis_destacadas(text) to anon, authenticated;
