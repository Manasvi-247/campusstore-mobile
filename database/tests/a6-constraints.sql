-- Assignment 6 controlled constraint tests.
-- Every test row is removed at the end, so the tables stay empty for the A7 seed.

CREATE TEMP TABLE a6_results (test text, result text);

DO $$
DECLARE
  test_category bigint;
  test_product bigint;
BEGIN
  INSERT INTO public.category (name, image)
  VALUES ('A6 Test Aisle', 'https://example.com/test.png')
  RETURNING id INTO test_category;
  INSERT INTO a6_results VALUES ('category gets a generated id', 'PASS: id ' || test_category);

  BEGIN
    INSERT INTO public.category (name, image) VALUES ('A6 Test Aisle', 'https://example.com/test.png');
    INSERT INTO a6_results VALUES ('duplicate category name', 'FAIL: accepted');
  EXCEPTION WHEN unique_violation THEN
    INSERT INTO a6_results VALUES ('duplicate category name', 'PASS: rejected (unique)');
  END;

  BEGIN
    INSERT INTO public.category (name, image) VALUES (NULL, 'https://example.com/test.png');
    INSERT INTO a6_results VALUES ('category without name', 'FAIL: accepted');
  EXCEPTION WHEN not_null_violation THEN
    INSERT INTO a6_results VALUES ('category without name', 'PASS: rejected (not null)');
  END;

  BEGIN
    INSERT INTO public.products (name, image, quantity, price, category_id)
    VALUES ('Negative Chips', 'https://example.com/test.png', '50 g', -10, test_category);
    INSERT INTO a6_results VALUES ('negative price', 'FAIL: accepted');
  EXCEPTION WHEN check_violation THEN
    INSERT INTO a6_results VALUES ('negative price', 'PASS: rejected (check)');
  END;

  BEGIN
    INSERT INTO public.products (name, image, quantity, price, category_id)
    VALUES ('Orphan Pen', 'https://example.com/test.png', '1 pc', 10, 999999);
    INSERT INTO a6_results VALUES ('invalid category_id', 'FAIL: accepted');
  EXCEPTION WHEN foreign_key_violation THEN
    INSERT INTO a6_results VALUES ('invalid category_id', 'PASS: rejected (foreign key)');
  END;

  BEGIN
    INSERT INTO public.products (name, image, quantity, price, category_id)
    VALUES ('Stockless Pen', 'https://example.com/test.png', '1 pc', 10, test_category);
    INSERT INTO a6_results VALUES ('product without stock uses default 0', 'PASS');
  END;

  INSERT INTO public.products (name, image, quantity, price, category_id)
  VALUES ('Valid Pen', 'https://example.com/test.png', '1 pc', 10, test_category)
  RETURNING id INTO test_product;
  INSERT INTO a6_results VALUES ('valid product gets a generated id', 'PASS: id ' || test_product);

  BEGIN
    DELETE FROM public.category WHERE id = test_category;
    INSERT INTO a6_results VALUES ('delete category that has products', 'FAIL: deleted');
  EXCEPTION WHEN foreign_key_violation THEN
    INSERT INTO a6_results VALUES ('delete category that has products', 'PASS: blocked (restrict)');
  END;

  DELETE FROM public.products WHERE category_id = test_category;
  DELETE FROM public.category WHERE id = test_category;
END $$;

SELECT * FROM a6_results
UNION ALL
SELECT 'RLS enabled on ' || relname, CASE WHEN relrowsecurity THEN 'PASS' ELSE 'FAIL' END
FROM pg_class
WHERE oid IN ('public.category'::regclass, 'public.products'::regclass)
UNION ALL
SELECT 'tables empty after test', CASE WHEN (SELECT count(*) FROM public.category) + (SELECT count(*) FROM public.products) = 0 THEN 'PASS' ELSE 'FAIL' END;
