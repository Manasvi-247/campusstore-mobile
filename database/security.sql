-- CampusStore read-only Data API (Assignment 8)
-- Run once in the SQL Editor after schema.sql and seed.sql. Safe to re-run.
--
-- Three separate layers decide what a public client can do:
--   1. Exposure: the public schema is served by the Data API (Settings > Data API).
--   2. Privileges: GRANT decides which operations a role may attempt on a table.
--   3. Row policies: RLS decides which rows a granted operation can see.

-- Layer 2: read-only privileges for both client roles
GRANT USAGE ON SCHEMA public TO anon, authenticated;

REVOKE ALL ON public.category FROM anon, authenticated;
REVOKE ALL ON public.products FROM anon, authenticated;

GRANT SELECT ON public.category TO anon, authenticated;
GRANT SELECT ON public.products TO anon, authenticated;

-- Layer 3: RLS stays on, with read-only policies only
ALTER TABLE public.category ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read categories" ON public.category;
CREATE POLICY "Public can read categories"
  ON public.category
  FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Public can read available products" ON public.products;
CREATE POLICY "Public can read available products"
  ON public.products
  FOR SELECT
  TO anon, authenticated
  USING (is_available);
