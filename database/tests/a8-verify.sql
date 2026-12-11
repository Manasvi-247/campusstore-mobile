-- Assignment 8 checks. Run the whole file once in the SQL Editor.
-- Prints one PASS/FAIL table. Steel Scissors is hidden and restored inside the run,
-- so the catalogue ends exactly as it started.

CREATE TEMP TABLE a8_results (step int, check_name text, result text);

DO $$
DECLARE
  visible_before int;
  visible_hidden int;
  visible_after int;
  scissors_hidden int;
  update_result text;
  insert_result text;
BEGIN
  SET LOCAL ROLE anon;
  SELECT count(*) INTO visible_before FROM public.products;

  BEGIN
    UPDATE public.products SET price = price WHERE name = 'Steel Scissors';
    update_result := 'FAIL: anon could update';
  EXCEPTION WHEN insufficient_privilege THEN
    update_result := 'PASS: permission denied';
  END;

  BEGIN
    INSERT INTO public.products (name, image, quantity, price, category_id)
    VALUES ('Free Laptop', 'https://example.com/x.png', '1 unit', 0, 6);
    insert_result := 'FAIL: anon could insert';
  EXCEPTION WHEN insufficient_privilege THEN
    insert_result := 'PASS: permission denied';
  END;
  RESET ROLE;

  UPDATE public.products SET is_available = false WHERE name = 'Steel Scissors';
  SET LOCAL ROLE anon;
  SELECT count(*) INTO visible_hidden FROM public.products;
  SELECT count(*) INTO scissors_hidden FROM public.products WHERE name = 'Steel Scissors';
  RESET ROLE;

  UPDATE public.products SET is_available = true WHERE name = 'Steel Scissors';
  SET LOCAL ROLE anon;
  SELECT count(*) INTO visible_after FROM public.products;
  RESET ROLE;

  INSERT INTO a8_results VALUES
    (4, 'anon UPDATE products', update_result),
    (5, 'anon INSERT products', insert_result),
    (6, 'anon sees all available products',
        CASE WHEN visible_before = 51 THEN 'PASS: 51 rows' ELSE 'CHECK: ' || visible_before || ' rows' END),
    (7, 'Steel Scissors hidden (is_available = false)',
        CASE WHEN scissors_hidden = 0 AND visible_hidden = visible_before - 1
             THEN 'PASS: anon sees ' || visible_hidden || ' rows, no scissors' ELSE 'FAIL' END),
    (8, 'Steel Scissors restored',
        CASE WHEN visible_after = visible_before THEN 'PASS: back to ' || visible_after || ' rows' ELSE 'FAIL' END);
END $$;

INSERT INTO a8_results
SELECT 1, grantee || ' on ' || table_name,
       CASE WHEN string_agg(privilege_type, ', ') = 'SELECT' THEN 'PASS: SELECT only'
            ELSE 'FAIL: ' || string_agg(privilege_type, ', ') END
FROM information_schema.role_table_grants
WHERE table_schema = 'public'
  AND table_name IN ('category', 'products')
  AND grantee IN ('anon', 'authenticated')
GROUP BY grantee, table_name;

INSERT INTO a8_results
SELECT 2, 'policy on ' || tablename || ': ' || policyname,
       CASE WHEN cmd = 'SELECT' THEN 'PASS: ' || cmd || ' using ' || qual ELSE 'FAIL: ' || cmd END
FROM pg_policies
WHERE schemaname = 'public';

INSERT INTO a8_results
SELECT 3, 'RLS enabled on ' || relname, CASE WHEN relrowsecurity THEN 'PASS' ELSE 'FAIL' END
FROM pg_class
WHERE oid IN ('public.category'::regclass, 'public.products'::regclass);

SELECT check_name, result FROM a8_results ORDER BY step, check_name;
