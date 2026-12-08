-- CampusStore SQL exercises (Assignment 7)
-- Run each numbered query on its own in the SQL Editor (select it, then Run).

-- 1a. All categories
SELECT id, name, image, created_at
FROM public.category
ORDER BY id;

-- 1b. All products
SELECT id, name, quantity, price, category_id, stock, is_available
FROM public.products
ORDER BY id;

-- 2. Products in one selected category (Stationery), resolved by name, not by a guessed ID
SELECT p.id, p.name, p.quantity, p.price
FROM public.products p
WHERE p.category_id = (SELECT id FROM public.category WHERE name = 'Stationery')
ORDER BY p.name;

-- 3. Case-insensitive partial name search
SELECT id, name, price
FROM public.products
WHERE name ILIKE '%choco%'
ORDER BY name;

-- 4a. Products under Rs 100
SELECT id, name, quantity, price
FROM public.products
WHERE price < 100
ORDER BY price, name;

-- 4b. Every product sorted by ascending price
SELECT id, name, price
FROM public.products
ORDER BY price ASC, name;

-- 5. Products joined to their category names
SELECT p.id, p.name AS product, c.name AS category, p.price
FROM public.products p
JOIN public.category c ON c.id = p.category_id
ORDER BY c.name, p.name;

-- 6. Product count per category, including categories with no products
SELECT c.name AS category, count(p.id) AS product_count
FROM public.category c
LEFT JOIN public.products p ON p.category_id = c.id
GROUP BY c.id, c.name
ORDER BY product_count DESC, c.name;

-- 7a. Replace the temporary Steel Scissors photo, touching only that one row
UPDATE public.products
SET image = 'https://images.unsplash.com/photo-1503792501406-2c40da09e1e2?w=400&h=400&fit=crop&q=80'
WHERE name = 'Steel Scissors'
  AND category_id = (SELECT id FROM public.category WHERE name = 'Stationery')
RETURNING id, name, image;

-- 7b. Verify: the scissors row has the real photo and no product still uses a placeholder
SELECT id, name, image
FROM public.products
WHERE name = 'Steel Scissors' OR image ILIKE '%placehold%';
