-- ============================================================
-- LearnHives: per-child progress tables (legal register Section 4, decision D2)
-- FOR ABHI TO RUN, once the Supabase project is restored:
--   Supabase Dashboard -> SQL Editor -> paste this file -> Run.
-- Safe to run twice. Creates three tables; changes nothing that already exists.
-- If it stops with "incompatible types" on child_id, children.id is not a uuid: send Claude the error, run nothing else.
-- Only the parent of a child can read or write that child's rows (D10).
-- Nothing personal is stored here: no names, no free text, no device data (D3).
-- ============================================================

-- 1. One row per child + lesson + item + stage
CREATE TABLE IF NOT EXISTS public.lesson_progress (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  child_id    uuid        NOT NULL REFERENCES public.children(id) ON DELETE CASCADE,
  lesson      text        NOT NULL CHECK (lesson ~ '^[a-z0-9-]{1,40}$'),
  item        text        NOT NULL CHECK (char_length(item) BETWEEN 1 AND 20),
  stage       text        NOT NULL CHECK (stage IN ('seedling','sprout','blossom','bloom')),
  seen_cards  smallint    NOT NULL DEFAULT 0 CHECK (seen_cards >= 0),
  answered    smallint    NOT NULL DEFAULT 0 CHECK (answered >= 0),
  story_done  boolean     NOT NULL DEFAULT false,
  completed   boolean     NOT NULL DEFAULT false,
  stars       smallint    NOT NULL DEFAULT 0 CHECK (stars BETWEEN 0 AND 3),
  -- Practice record (Abhi, 13 Dec 2026): which questions were right first time in the latest go, and up to
  -- 5 dates when all of them were. "Secure" = two different dates. A fixed rule, not a score.
  first_try   smallint[]  NOT NULL DEFAULT '{}' CHECK (cardinality(first_try) <= 20),
  ft_days     date[]      NOT NULL DEFAULT '{}' CHECK (cardinality(ft_days) <= 5),
  updated_at  timestamptz NOT NULL DEFAULT now(),
  UNIQUE (child_id, lesson, item, stage)
);
-- If the table already existed from an earlier run, add the two new columns:
ALTER TABLE public.lesson_progress ADD COLUMN IF NOT EXISTS first_try smallint[] NOT NULL DEFAULT '{}';
ALTER TABLE public.lesson_progress ADD COLUMN IF NOT EXISTS ft_days   date[]     NOT NULL DEFAULT '{}';

-- 2. Active minutes per child per day (raw rows deleted after 12 months, D4)
CREATE TABLE IF NOT EXISTS public.lesson_sessions (
  child_id        uuid    NOT NULL REFERENCES public.children(id) ON DELETE CASCADE,
  day             date    NOT NULL,
  active_seconds  integer NOT NULL DEFAULT 0 CHECK (active_seconds BETWEEN 0 AND 86400),
  -- Minutes a grown-up added that day with the PIN, on top of the daily limit
  extra_minutes   smallint NOT NULL DEFAULT 0 CHECK (extra_minutes BETWEEN 0 AND 120),
  PRIMARY KEY (child_id, day)
);
ALTER TABLE public.lesson_sessions ADD COLUMN IF NOT EXISTS extra_minutes smallint NOT NULL DEFAULT 0;

-- 2b. One row of settings per child, so a second device (the iPad) shows the same set-up (Abhi, 13 Dec 2026).
--     Fixed choices only: no names, no free text.
CREATE TABLE IF NOT EXISTS public.child_settings (
  child_id      uuid PRIMARY KEY REFERENCES public.children(id) ON DELETE CASCADE,
  buddy         text     CHECK (buddy IN ('Biscuit','Mittens','Clover','Puddles','Bamboo','Coco')),
  scene         text     NOT NULL DEFAULT 'auto' CHECK (scene IN ('auto','pollen','petals','bubbles','leaves','rain','snow')),
  helper_lang   text     NOT NULL DEFAULT 'en' CHECK (helper_lang ~ '^[a-z]{2,3}(-[A-Za-z0-9]{2,8})?$'),
  daily_limit   smallint NOT NULL DEFAULT 20 CHECK (daily_limit BETWEEN 10 AND 60),
  updated_at    timestamptz NOT NULL DEFAULT now()
);

-- 3. Row-level security: a parent sees and changes only their own children's rows
ALTER TABLE public.lesson_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lesson_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.child_settings  ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Parent owns settings" ON public.child_settings;
CREATE POLICY "Parent owns settings" ON public.child_settings FOR ALL
  USING      (EXISTS (SELECT 1 FROM public.children c WHERE c.id = child_id AND c.parent_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM public.children c WHERE c.id = child_id AND c.parent_id = auth.uid()));

DROP POLICY IF EXISTS "Parent owns progress" ON public.lesson_progress;
CREATE POLICY "Parent owns progress" ON public.lesson_progress FOR ALL
  USING      (EXISTS (SELECT 1 FROM public.children c WHERE c.id = child_id AND c.parent_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM public.children c WHERE c.id = child_id AND c.parent_id = auth.uid()));

DROP POLICY IF EXISTS "Parent owns sessions" ON public.lesson_sessions;
CREATE POLICY "Parent owns sessions" ON public.lesson_sessions FOR ALL
  USING      (EXISTS (SELECT 1 FROM public.children c WHERE c.id = child_id AND c.parent_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM public.children c WHERE c.id = child_id AND c.parent_id = auth.uid()));

-- 4. Check: all three tables should show rls_enabled = true
SELECT relname AS table_name, relrowsecurity AS rls_enabled
FROM pg_class
WHERE relname IN ('lesson_progress', 'lesson_sessions', 'child_settings')
  AND relnamespace = (SELECT oid FROM pg_namespace WHERE nspname = 'public');

-- Note: the 12-month clean-up of lesson_sessions (D4) is a scheduled job, set up separately.
-- Note: the grown-up PIN is not in these tables. It stays on each device (hashed) until Abhi decides
-- whether one PIN should follow the account (legal register, open question).
