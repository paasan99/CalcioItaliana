-- ============================================================
-- PARABELLUM ITALIANO — Database-skjema for Supabase
-- ============================================================
-- Kjør dette i Supabase: Project > SQL Editor > New query > Run
-- ============================================================

-- ---------- PROFILER (spillere) ----------
-- Kobles automatisk til Supabase sin innebygde auth.users-tabell
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  jersey_number int,
  created_at timestamptz default now(),
  total_xp int default 0,
  current_streak int default 0,
  longest_streak int default 0,
  last_practice_date date,
  skill_level numeric default 1.0  -- brukes til adaptiv vanskelighet, 0.5 - 3.0
);

-- ---------- KATEGORIER ----------
create table public.categories (
  id serial primary key,
  slug text unique not null,
  name_no text not null,       -- norsk navn (UI)
  name_it text not null,       -- italiensk navn
  icon text default '⚽',
  sort_order int default 0
);

-- ---------- ORD / FRASER ----------
create table public.phrases (
  id serial primary key,
  category_id int references public.categories(id) on delete cascade,
  italian text not null,
  norwegian text not null,
  phonetic text,               -- enkel uttale-hjelp, f.eks "PAL-lah"
  difficulty int default 1,    -- 1 = lett, 2 = middels, 3 = vanskelig
  context_note text,           -- ekstra forklaring, f.eks brukstilfelle
  sort_order int default 0
);

-- ---------- ØVINGSSESJONER (logges hver gang en spiller øver) ----------
create table public.practice_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  category_id int references public.categories(id),
  started_at timestamptz default now(),
  ended_at timestamptz,
  duration_seconds int,
  questions_total int default 0,
  questions_correct int default 0,
  xp_earned int default 0
);

-- ---------- SVAR-LOGG (per spørsmål, brukes til adaptiv vanskelighet) ----------
create table public.answer_log (
  id bigserial primary key,
  session_id uuid references public.practice_sessions(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  phrase_id int references public.phrases(id) on delete cascade,
  was_correct boolean not null,
  response_time_ms int,
  answered_at timestamptz default now()
);

-- ---------- ORD-MESTRING (spaced repetition-status per spiller/ord) ----------
create table public.word_mastery (
  user_id uuid references public.profiles(id) on delete cascade,
  phrase_id int references public.phrases(id) on delete cascade,
  times_seen int default 0,
  times_correct int default 0,
  ease numeric default 2.0,         -- justeres opp/ned basert på treffsikkerhet
  next_review timestamptz default now(),
  last_seen timestamptz,
  primary key (user_id, phrase_id)
);

-- ============================================================
-- ROW LEVEL SECURITY — sørger for at spillere kun ser sine egne data
-- ============================================================
alter table public.profiles enable row level security;
alter table public.practice_sessions enable row level security;
alter table public.answer_log enable row level security;
alter table public.word_mastery enable row level security;
alter table public.categories enable row level security;
alter table public.phrases enable row level security;

-- Profiler: en bruker kan se og endre kun sin egen profil
create policy "Se egen profil" on public.profiles
  for select using (auth.uid() = id);
create policy "Oppdater egen profil" on public.profiles
  for update using (auth.uid() = id);
create policy "Opprett egen profil" on public.profiles
  for insert with check (auth.uid() = id);

-- Kategorier og fraser: alle innloggede kan lese (delt innhold)
create policy "Alle kan lese kategorier" on public.categories
  for select using (auth.role() = 'authenticated');
create policy "Alle kan lese fraser" on public.phrases
  for select using (auth.role() = 'authenticated');

-- Sesjoner: kun egne
create policy "Se egne sesjoner" on public.practice_sessions
  for select using (auth.uid() = user_id);
create policy "Opprett egne sesjoner" on public.practice_sessions
  for insert with check (auth.uid() = user_id);
create policy "Oppdater egne sesjoner" on public.practice_sessions
  for update using (auth.uid() = user_id);

-- Svar-logg: kun egne
create policy "Se egen svarlogg" on public.answer_log
  for select using (auth.uid() = user_id);
create policy "Opprett egen svarlogg" on public.answer_log
  for insert with check (auth.uid() = user_id);

-- Ord-mestring: kun egne
create policy "Se egen mestring" on public.word_mastery
  for select using (auth.uid() = user_id);
create policy "Opprett egen mestring" on public.word_mastery
  for insert with check (auth.uid() = user_id);
create policy "Oppdater egen mestring" on public.word_mastery
  for update using (auth.uid() = user_id);

-- ============================================================
-- VIEW: enkel lagtavle (kun navn + xp + streak, ikke sensitive data)
-- ============================================================
create view public.leaderboard as
  select display_name, jersey_number, total_xp, current_streak, longest_streak
  from public.profiles
  order by total_xp desc;

alter view public.leaderboard set (security_invoker = on);

-- ============================================================
-- FERDIG. Neste steg: kjør seed-data.sql for å fylle med innhold.
-- ============================================================
