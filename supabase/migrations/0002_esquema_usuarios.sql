-- ============================================================
-- 0002 · ESQUEMA DE USUARIOS, NIVELES Y ACTIVIDAD
-- Ejecutar en el SQL Editor del panel de Supabase, después de 0001.
--
-- Modelo de acceso progresivo (CLAUDE.md del proyecto):
--   visitante  — sin cuenta (no existe en la tabla)
--   iniciado   — registro gratuito
--   complice   — interacción sostenida (5 expedientes + 1 hipótesis) o a mano
--   cronista   — invitación
-- ============================================================

-- ---------- Limpieza idempotente ----------
-- Este script se puede ejecutar varias veces: borra lo que él mismo crea.
-- (Las cuentas de auth.users no se tocan; los perfiles se regeneran abajo.)
drop trigger if exists on_auth_user_created on auth.users;
drop table if exists public.contenido_overrides cascade;
drop table if exists public.invitaciones cascade;
drop table if exists public.hipotesis cascade;
drop table if exists public.eventos cascade;
drop table if exists public.perfiles cascade;
drop function if exists public.canjear_invitacion(text) cascade;
drop function if exists public.greatest_nivel(public.nivel_acceso, public.nivel_acceso) cascade;
drop function if exists public.trg_evaluar_progresion() cascade;
drop function if exists public.evaluar_progresion(uuid) cascade;
drop function if exists public.proteger_campos_perfil() cascade;
drop function if exists public.crear_perfil_desde_auth() cascade;
drop function if exists public.touch_updated_at() cascade;
drop function if exists public.nivel_rank(text) cascade;
drop function if exists public.es_admin() cascade;
drop type if exists public.nivel_acceso cascade;

-- ---------- Tipos ----------
create type public.nivel_acceso as enum ('iniciado', 'complice', 'cronista');

-- ---------- Perfiles ----------
create table public.perfiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null unique,
  alias text,
  nivel public.nivel_acceso not null default 'iniciado',
  es_admin boolean not null default false,
  invitado_por uuid references public.perfiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------- Actividad (para medir la interacción sostenida) ----------
create table public.eventos (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.perfiles (id) on delete cascade,
  tipo text not null,          -- 'expediente_abierto', 'reseña_vista', 'video_visto', ...
  ref text not null,           -- slug del contenido
  created_at timestamptz not null default now()
);
create index eventos_user_idx on public.eventos (user_id, tipo, ref);

-- ---------- Hipótesis de los lectores ----------
create table public.hipotesis (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.perfiles (id) on delete cascade,
  texto text not null check (char_length(texto) between 10 and 2000),
  ref text,                    -- contenido al que se refiere (opcional)
  estado text not null default 'recibida' check (estado in ('recibida', 'leida', 'destacada', 'descartada')),
  created_at timestamptz not null default now()
);
create index hipotesis_user_idx on public.hipotesis (user_id);

-- ---------- Invitaciones (nivel Cronista) ----------
create table public.invitaciones (
  codigo text primary key,
  nivel public.nivel_acceso not null default 'cronista',
  usos_max integer not null default 1,
  usos integer not null default 0,
  creado_por uuid references public.perfiles (id) on delete set null,
  created_at timestamptz not null default now()
);

-- ---------- Overrides de contenido (cambiar visibilidad sin desplegar) ----------
create table public.contenido_overrides (
  coleccion text not null,     -- 'expedientes', 'orbitales', 'noticias', ...
  slug text not null,
  visibilidad text check (visibilidad in ('publico', 'clasificado', 'oculto')),
  nivel_minimo text check (nivel_minimo in ('visitante', 'iniciado', 'complice', 'cronista')),
  updated_at timestamptz not null default now(),
  primary key (coleccion, slug)
);

-- ---------- Funciones auxiliares ----------
create or replace function public.es_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select coalesce((select es_admin from public.perfiles where id = auth.uid()), false);
$$;

create or replace function public.nivel_rank(n text)
returns integer
language sql
immutable
as $$
  select case n
    when 'visitante' then 0
    when 'iniciado' then 1
    when 'complice' then 2
    when 'cronista' then 3
    else 0 end;
$$;

-- updated_at automático
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;
create trigger perfiles_touch before update on public.perfiles
  for each row execute function public.touch_updated_at();

-- ---------- Alta automática de perfil al crear la cuenta ----------
create or replace function public.crear_perfil_desde_auth()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.perfiles (id, email, alias)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', split_part(new.email, '@', 1))
  )
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.crear_perfil_desde_auth();

-- ---------- Un usuario normal no puede cambiarse el nivel ni hacerse admin ----------
create or replace function public.proteger_campos_perfil()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.es_admin() and auth.uid() is not null then
    new.nivel := old.nivel;
    new.es_admin := old.es_admin;
    new.invitado_por := old.invitado_por;
    new.email := old.email;
  end if;
  return new;
end $$;
create trigger perfiles_proteger before update on public.perfiles
  for each row execute function public.proteger_campos_perfil();

-- ---------- Progresión Iniciado → Cómplice ----------
-- Regla inicial: 5 expedientes distintos abiertos + 1 hipótesis enviada.
create or replace function public.evaluar_progresion(p_user uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_nivel public.nivel_acceso;
  v_exp integer;
  v_hip integer;
begin
  select nivel into v_nivel from public.perfiles where id = p_user;
  if v_nivel is distinct from 'iniciado' then return; end if;
  select count(distinct ref) into v_exp from public.eventos where user_id = p_user and tipo = 'expediente_abierto';
  select count(*) into v_hip from public.hipotesis where user_id = p_user;
  if v_exp >= 5 and v_hip >= 1 then
    update public.perfiles set nivel = 'complice' where id = p_user;
  end if;
end $$;

create or replace function public.trg_evaluar_progresion()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  perform public.evaluar_progresion(new.user_id);
  return new;
end $$;
create trigger eventos_progresion after insert on public.eventos
  for each row execute function public.trg_evaluar_progresion();
create trigger hipotesis_progresion after insert on public.hipotesis
  for each row execute function public.trg_evaluar_progresion();

-- ---------- Canjear invitación ----------
create or replace function public.greatest_nivel(a public.nivel_acceso, b public.nivel_acceso)
returns public.nivel_acceso
language sql immutable as $$
  select case when public.nivel_rank(a::text) >= public.nivel_rank(b::text) then a else b end;
$$;

create or replace function public.canjear_invitacion(p_codigo text)
returns public.nivel_acceso
language plpgsql
security definer
set search_path = public
as $$
declare
  v_inv public.invitaciones%rowtype;
begin
  if auth.uid() is null then raise exception 'Sin sesión'; end if;
  select * into v_inv from public.invitaciones where codigo = p_codigo for update;
  if not found then raise exception 'Código no válido'; end if;
  if v_inv.usos >= v_inv.usos_max then raise exception 'Código agotado'; end if;
  update public.invitaciones set usos = usos + 1 where codigo = p_codigo;
  update public.perfiles
    set nivel = greatest_nivel(nivel, v_inv.nivel), invitado_por = v_inv.creado_por
    where id = auth.uid();
  return v_inv.nivel;
end $$;

-- ---------- Row Level Security ----------
alter table public.perfiles enable row level security;
alter table public.eventos enable row level security;
alter table public.hipotesis enable row level security;
alter table public.invitaciones enable row level security;
alter table public.contenido_overrides enable row level security;

-- Perfiles: cada uno ve y edita el suyo (los campos sensibles los protege el trigger); admin, todo.
create policy "perfil propio: leer" on public.perfiles for select using (id = auth.uid() or public.es_admin());
create policy "perfil propio: editar" on public.perfiles for update using (id = auth.uid() or public.es_admin());

-- Eventos: cada uno registra y lee los suyos; admin lee todo.
create policy "eventos: insertar propios" on public.eventos for insert with check (user_id = auth.uid());
create policy "eventos: leer propios" on public.eventos for select using (user_id = auth.uid() or public.es_admin());

-- Hipótesis: cada uno envía y lee las suyas; admin lee y gestiona todas.
create policy "hipotesis: insertar propias" on public.hipotesis for insert with check (user_id = auth.uid());
create policy "hipotesis: leer propias" on public.hipotesis for select using (user_id = auth.uid() or public.es_admin());
create policy "hipotesis: admin gestiona" on public.hipotesis for update using (public.es_admin());
create policy "hipotesis: admin borra" on public.hipotesis for delete using (public.es_admin());

-- Invitaciones: solo admin (el canje va por función con security definer).
create policy "invitaciones: admin" on public.invitaciones for all using (public.es_admin()) with check (public.es_admin());

-- Overrides: lectura pública (el sitio los consulta), escritura admin.
create policy "overrides: leer" on public.contenido_overrides for select using (true);
create policy "overrides: admin escribe" on public.contenido_overrides for all using (public.es_admin()) with check (public.es_admin());

-- ---------- Bootstrap: perfiles de las cuentas ya existentes + primer admin ----------
insert into public.perfiles (id, email, alias)
select u.id, u.email, coalesce(u.raw_user_meta_data ->> 'full_name', split_part(u.email, '@', 1))
from auth.users u
on conflict (id) do nothing;

-- >>> Cambia el correo si tu cuenta de Supabase usa otro <<<
update public.perfiles
  set es_admin = true, nivel = 'cronista'
  where email = 'uriel.montero.seijas@gmail.com';
