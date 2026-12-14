-- ============================================================
-- LearnHives: complete database set-up for the NEW Supabase project
--   https://hxlmtxrijazoimvatrfq.supabase.co  (Mumbai, ap-south-1), created 14 Dec 2026.
--
-- FOR ABHI TO RUN, once:  Supabase Dashboard -> SQL Editor -> New query -> paste this whole file -> Run.
-- Safe to run twice (it only creates what is missing and re-creates the access rules).
-- It creates 7 tables, switches on row-level security on every one, and gives the website the
-- minimum access it needs. The last statement prints a check: every row must say rls_enabled = true.
--
-- What is stored and why: docs/LEGAL-REQUIREMENTS.md, Section 4. Nothing here holds free text about a
-- child, photos, voice, location or device details (D3). No table can be read without logging in.
-- The old file supabase-rls-setup.sql was for the old Tokyo project and is not needed here.
-- ============================================================

-- ------------------------------------------------------------
-- 1. Parent profile: the consent record (decision D6)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.parent_profiles (
  user_id         uuid PRIMARY KEY DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  consent_given   boolean     NOT NULL DEFAULT false,
  consent_at      timestamptz,
  policy_version  text        CHECK (policy_version ~ '^[0-9A-Za-z._-]{1,20}$'),
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now(),
  CHECK (consent_given = false OR (consent_at IS NOT NULL AND policy_version IS NOT NULL))
);

-- ------------------------------------------------------------
-- 2. Children: first name (or nickname), age in whole years, avatar. Nothing else.
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.children (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  parent_id   uuid        NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  name        text        NOT NULL CHECK (char_length(btrim(name)) BETWEEN 1 AND 30),
  age         smallint    NOT NULL CHECK (age BETWEEN 2 AND 6),
  character   text        NOT NULL DEFAULT 'buzz' CHECK (character ~ '^[a-z0-9-]{1,20}$'),
  created_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS children_parent_idx ON public.children (parent_id);

-- ------------------------------------------------------------
-- 3. Subscription: written only by the Stripe webhook (server). The parent can read their own row.
--    No card details are ever stored here; Stripe keeps those.
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.subscriptions (
  user_id                 uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  stripe_customer_id      text,
  stripe_subscription_id  text,
  status                  text,
  plan                    text,
  current_period_end      timestamptz,
  cancel_at_period_end    boolean     NOT NULL DEFAULT false,
  updated_at              timestamptz NOT NULL DEFAULT now()
);

-- ------------------------------------------------------------
-- 4. Lesson progress: one row per child + lesson + item + stage (decision D2)
--    Practice record: which questions were right first time in the latest go, and up to 5 dates when
--    all of them were. "Secure" = two different dates. A fixed rule, not a score or a profile (D1).
-- ------------------------------------------------------------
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
  first_try   smallint[]  NOT NULL DEFAULT '{}' CHECK (cardinality(first_try) <= 20),
  ft_days     date[]      NOT NULL DEFAULT '{}' CHECK (cardinality(ft_days) <= 5),
  updated_at  timestamptz NOT NULL DEFAULT now(),
  UNIQUE (child_id, lesson, item, stage)
);

-- ------------------------------------------------------------
-- 5. Active minutes per child per day, and extra minutes a grown-up added with the PIN
--    (raw rows are deleted after 12 months, D4: a scheduled job, set up separately)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.lesson_sessions (
  child_id        uuid     NOT NULL REFERENCES public.children(id) ON DELETE CASCADE,
  day             date     NOT NULL,
  active_seconds  integer  NOT NULL DEFAULT 0 CHECK (active_seconds BETWEEN 0 AND 86400),
  extra_minutes   smallint NOT NULL DEFAULT 0 CHECK (extra_minutes BETWEEN 0 AND 120),
  PRIMARY KEY (child_id, day)
);

-- ------------------------------------------------------------
-- 6. Settings per child, so every device shows the same set-up (Abhi, 13 Dec 2026).
--    Fixed choices only. The grown-up PIN is NOT here: it stays on each device.
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.child_settings (
  child_id      uuid PRIMARY KEY REFERENCES public.children(id) ON DELETE CASCADE,
  buddy         text     CHECK (buddy IN ('Biscuit','Mittens','Clover','Puddles','Bamboo','Coco')),
  scene         text     NOT NULL DEFAULT 'auto' CHECK (scene IN ('auto','pollen','petals','bubbles','leaves','rain','snow')),
  helper_lang   text     NOT NULL DEFAULT 'en' CHECK (helper_lang ~ '^[a-z]{2,3}(-[A-Za-z0-9]{2,8})?$'),
  daily_limit   smallint NOT NULL DEFAULT 20 CHECK (daily_limit BETWEEN 10 AND 60),
  updated_at    timestamptz NOT NULL DEFAULT now()
);

-- ------------------------------------------------------------
-- 7. Deletion log (decision D5): proof that a parent's delete request was carried out.
--    Holds no child data: only who asked, when, and how many child profiles were removed.
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.deletion_log (
  id            bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id       uuid        NOT NULL DEFAULT auth.uid(),
  what          text        NOT NULL CHECK (what IN ('child','progress','account')),
  children      smallint    NOT NULL DEFAULT 0 CHECK (children >= 0),
  requested_at  timestamptz NOT NULL DEFAULT now()
);

-- ============================================================
-- ROW-LEVEL SECURITY: a parent sees and changes only their own rows. Always on.
-- ============================================================
ALTER TABLE public.parent_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.children        ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscriptions   ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lesson_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lesson_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.child_settings  ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.deletion_log    ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Parent owns profile" ON public.parent_profiles;
CREATE POLICY "Parent owns profile" ON public.parent_profiles FOR ALL TO authenticated
  USING ((SELECT auth.uid()) = user_id) WITH CHECK ((SELECT auth.uid()) = user_id);

DROP POLICY IF EXISTS "Parent owns children" ON public.children;
CREATE POLICY "Parent owns children" ON public.children FOR ALL TO authenticated
  USING ((SELECT auth.uid()) = parent_id) WITH CHECK ((SELECT auth.uid()) = parent_id);

-- Read only from the browser. Only the Stripe webhook (server key) writes subscriptions.
DROP POLICY IF EXISTS "Parent reads own subscription" ON public.subscriptions;
CREATE POLICY "Parent reads own subscription" ON public.subscriptions FOR SELECT TO authenticated
  USING ((SELECT auth.uid()) = user_id);

DROP POLICY IF EXISTS "Parent owns progress" ON public.lesson_progress;
CREATE POLICY "Parent owns progress" ON public.lesson_progress FOR ALL TO authenticated
  USING      (EXISTS (SELECT 1 FROM public.children c WHERE c.id = child_id AND c.parent_id = (SELECT auth.uid())))
  WITH CHECK (EXISTS (SELECT 1 FROM public.children c WHERE c.id = child_id AND c.parent_id = (SELECT auth.uid())));

DROP POLICY IF EXISTS "Parent owns sessions" ON public.lesson_sessions;
CREATE POLICY "Parent owns sessions" ON public.lesson_sessions FOR ALL TO authenticated
  USING      (EXISTS (SELECT 1 FROM public.children c WHERE c.id = child_id AND c.parent_id = (SELECT auth.uid())))
  WITH CHECK (EXISTS (SELECT 1 FROM public.children c WHERE c.id = child_id AND c.parent_id = (SELECT auth.uid())));

DROP POLICY IF EXISTS "Parent owns settings" ON public.child_settings;
CREATE POLICY "Parent owns settings" ON public.child_settings FOR ALL TO authenticated
  USING      (EXISTS (SELECT 1 FROM public.children c WHERE c.id = child_id AND c.parent_id = (SELECT auth.uid())))
  WITH CHECK (EXISTS (SELECT 1 FROM public.children c WHERE c.id = child_id AND c.parent_id = (SELECT auth.uid())));

-- A parent can add a line to the deletion log and read their own lines; nobody can change or remove one.
DROP POLICY IF EXISTS "Parent adds deletion line" ON public.deletion_log;
CREATE POLICY "Parent adds deletion line" ON public.deletion_log FOR INSERT TO authenticated
  WITH CHECK ((SELECT auth.uid()) = user_id);
DROP POLICY IF EXISTS "Parent reads own deletion lines" ON public.deletion_log;
CREATE POLICY "Parent reads own deletion lines" ON public.deletion_log FOR SELECT TO authenticated
  USING ((SELECT auth.uid()) = user_id);

-- ============================================================
-- ACCESS (grants). New Supabase projects give the website no access until it is granted.
--   anon          = a visitor who is not logged in: NOTHING.
--   authenticated = a logged-in parent: only what the rules above allow.
--   service_role  = our own server functions (Stripe webhook, welcome email).
-- ============================================================
REVOKE ALL ON public.parent_profiles, public.children, public.subscriptions, public.lesson_progress,
              public.lesson_sessions, public.child_settings, public.deletion_log FROM anon, authenticated;

GRANT USAGE ON SCHEMA public TO authenticated, service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.parent_profiles, public.children, public.lesson_progress,
                                        public.lesson_sessions, public.child_settings TO authenticated;
GRANT SELECT          ON public.subscriptions TO authenticated;
GRANT SELECT, INSERT  ON public.deletion_log  TO authenticated;
GRANT ALL ON public.parent_profiles, public.children, public.subscriptions, public.lesson_progress,
             public.lesson_sessions, public.child_settings, public.deletion_log TO service_role;

-- ============================================================
-- CHECK: 7 rows, and every one must show rls_enabled = true
-- ============================================================
SELECT relname AS table_name, relrowsecurity AS rls_enabled
FROM pg_class
WHERE relnamespace = (SELECT oid FROM pg_namespace WHERE nspname = 'public')
  AND relname IN ('parent_profiles','children','subscriptions','lesson_progress','lesson_sessions','child_settings','deletion_log')
ORDER BY relname;
