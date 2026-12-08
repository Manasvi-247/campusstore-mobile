-- CampusStore seed data (Assignment 7)
-- Run after schema.sql. Safe to re-run: existing rows are skipped, never duplicated.
-- Category IDs are looked up by name, never assumed to be 1, 2, 3.
-- "Dark Fantasy Choco Fills" is left out on purpose: it is added by hand in Table Editor.
-- "Steel Scissors" starts with a TEMPORARY placeholder photo; queries.sql replaces it.

INSERT INTO public.category (name, image)
VALUES
  ('Late Night Snacks', 'https://images.openfoodfacts.org/images/products/890/105/885/1298/front_en.31.400.jpg'),
  ('Drinks & Chai', 'https://images.openfoodfacts.org/images/products/890/257/910/3415/front_en.20.400.jpg'),
  ('Stationery', 'https://images.unsplash.com/photo-1612367980327-7454a7276aa7?w=400&h=400&fit=crop&q=80'),
  ('Study Gear', 'https://images.unsplash.com/photo-1574607383077-47ddc2dc51c4?w=400&h=400&fit=crop&q=80'),
  ('Bottles & Mugs', 'https://images.unsplash.com/photo-1625708458528-802ec79b1ed8?w=400&h=400&fit=crop&q=80'),
  ('Hostel Room', 'https://images.unsplash.com/photo-1511461744085-90a4d1c66be3?w=400&h=400&fit=crop&q=80'),
  ('Personal Care', 'https://images.openfoodfacts.org/images/products/890/139/660/2309/front_en.3.400.jpg'),
  ('Laundry & Cleaning', 'https://images.openfoodfacts.org/images/products/890/910/605/0426/front_en.3.400.jpg')
ON CONFLICT (name) DO NOTHING;

INSERT INTO public.products (name, image, quantity, price, category_id, stock)
SELECT v.name, v.image, v.quantity, v.price, c.id, v.stock
FROM (
  VALUES
    -- Late Night Snacks
    ('Late Night Snacks', '2-Minute Masala Noodles', '70 g', 14.00, 'https://images.openfoodfacts.org/images/products/890/105/885/1298/front_en.31.400.jpg', 48),
    ('Late Night Snacks', 'Glucose Biscuits', '45 g', 5.00, 'https://images.openfoodfacts.org/images/products/890/171/913/4845/front_en.11.400.jpg', 48),
    ('Late Night Snacks', 'India''s Magic Masala', '90 g', 40.00, 'https://images.openfoodfacts.org/images/products/890/149/100/0789/front_en.30.400.jpg', 48),
    ('Late Night Snacks', 'Dairy Milk Chocolate', '13.2 g', 10.00, 'https://images.openfoodfacts.org/images/products/890/123/303/0548/front_en.16.400.jpg', 48),
    ('Late Night Snacks', 'Mad Angles Achaari Masti', '30 g', 20.00, 'https://images.openfoodfacts.org/images/products/890/172/501/3677/front_en.7.400.jpg', 48),
    ('Late Night Snacks', 'Good Day Cashew Cookies', '75 g', 20.00, 'https://images.openfoodfacts.org/images/products/890/106/315/1321/front_fr.3.400.jpg', 48),
    ('Late Night Snacks', 'Aloo Bhujia', '200 g', 55.00, 'https://images.openfoodfacts.org/images/products/890/406/321/8124/front_en.4.400.jpg', 48),
    ('Late Night Snacks', 'Hide & Seek Choco Chip', '100 g', 30.00, 'https://images.openfoodfacts.org/images/products/890/171/911/7213/front_fr.15.400.jpg', 48),
    ('Late Night Snacks', 'KitKat Wafer Bar', '22.1 g', 20.00, 'https://images.openfoodfacts.org/images/products/890/105/801/5171/front_en.12.400.jpg', 48),
    ('Late Night Snacks', 'Marie Gold Biscuits', '68 g', 10.00, 'https://images.openfoodfacts.org/images/products/890/106/316/2464/front_en.10.400.jpg', 48),
    -- Drinks & Chai
    ('Drinks & Chai', 'Kool Kesar Milk', '180 ml', 25.00, 'https://images.openfoodfacts.org/images/products/890/126/215/2211/front_en.43.400.jpg', 48),
    ('Drinks & Chai', 'Classic Instant Coffee', '45 g', 175.00, 'https://images.openfoodfacts.org/images/products/89009949/front_en.4.400.jpg', 48),
    ('Drinks & Chai', 'Frooti Mango Drink', '150 ml', 10.00, 'https://images.openfoodfacts.org/images/products/890/257/910/3415/front_en.20.400.jpg', 48),
    ('Drinks & Chai', 'Packaged Drinking Water', '2 L', 30.00, 'https://images.openfoodfacts.org/images/products/890/601/729/0064/front_en.16.400.jpg', 48),
    ('Drinks & Chai', 'Coca-Cola', '250 ml', 20.00, 'https://images.openfoodfacts.org/images/products/890/176/401/2914/front_en.29.400.jpg', 48),
    ('Drinks & Chai', 'Tata Tea Gold', '500 g', 299.00, 'https://images.openfoodfacts.org/images/products/890/105/200/3723/front_en.4.400.jpg', 48),
    -- Stationery
    ('Stationery', 'Spiral Notebook, A5 Ruled', '200 pages', 60.00, 'https://images.unsplash.com/photo-1612367980327-7454a7276aa7?w=400&h=400&fit=crop&q=80', 12),
    ('Stationery', 'Ballpoint Pen', '1 pen', 25.00, 'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=400&h=400&fit=crop&q=80', 12),
    ('Stationery', 'Neon Highlighter', '1 pen', 45.00, 'https://images.unsplash.com/photo-1616964666162-31f61986d9aa?w=400&h=400&fit=crop&q=80', 12),
    ('Stationery', 'Sticky Notes, Yellow', '100 sheets', 45.00, 'https://images.unsplash.com/photo-1580934174026-8142803ebb5b?w=400&h=400&fit=crop&q=80', 12),
    ('Stationery', 'HB Pencils', 'Pack of 10', 40.00, 'https://images.unsplash.com/photo-1667687435942-4fdff73a3ed6?w=400&h=400&fit=crop&q=80', 12),
    ('Stationery', 'Steel Scissors', '1 pair', 75.00, 'https://placehold.co/600x600/png?text=Temporary+photo', 12),
    ('Stationery', 'Pastel File Folders', 'Set of 3', 120.00, 'https://images.unsplash.com/photo-1654610285929-a1b63280dd60?w=400&h=400&fit=crop&q=80', 12),
    -- Study Gear
    ('Study Gear', 'Wireless Headphones', '1 unit', 1299.00, 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&h=400&fit=crop&q=80', 12),
    ('Study Gear', 'Scientific Calculator', '1 unit', 650.00, 'https://images.unsplash.com/photo-1574607383077-47ddc2dc51c4?w=400&h=400&fit=crop&q=80', 12),
    ('Study Gear', 'Desk Lamp, Adjustable Arm', '1 unit', 499.00, 'https://images.unsplash.com/photo-1519219788971-8d9797e0928e?w=400&h=400&fit=crop&q=80', 12),
    ('Study Gear', 'College Backpack', '25 L', 899.00, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop&q=80', 12),
    ('Study Gear', 'USB Flash Drive', '64 GB', 349.00, 'https://images.unsplash.com/photo-1587145820098-23e484e69816?w=400&h=400&fit=crop&q=80', 12),
    ('Study Gear', 'Ruler & Protractor Set', '2 pieces', 80.00, 'https://images.unsplash.com/photo-1789369136673-1d585b2cfa62?w=400&h=400&fit=crop&q=80', 12),
    -- Bottles & Mugs
    ('Bottles & Mugs', 'Steel Water Bottle', '1 L', 349.00, 'https://images.unsplash.com/photo-1625708458528-802ec79b1ed8?w=400&h=400&fit=crop&q=80', 12),
    ('Bottles & Mugs', 'Insulated Coffee Flask', '500 ml', 425.00, 'https://images.unsplash.com/photo-1616170919057-5946e5f0c9f6?w=400&h=400&fit=crop&q=80', 12),
    ('Bottles & Mugs', 'Glass Water Bottle', '750 ml', 199.00, 'https://images.unsplash.com/photo-1591704951890-0862b2e98acb?w=400&h=400&fit=crop&q=80', 12),
    ('Bottles & Mugs', 'Gym Shaker Bottle', '600 ml', 249.00, 'https://images.unsplash.com/photo-1642539088032-41a1fb000bc5?w=400&h=400&fit=crop&q=80', 12),
    ('Bottles & Mugs', 'Ceramic Coffee Mug', '350 ml', 149.00, 'https://images.unsplash.com/photo-1614767866551-fe60a95d0d19?w=400&h=400&fit=crop&q=80', 12),
    ('Bottles & Mugs', 'Travel Tumbler', '450 ml', 299.00, 'https://images.unsplash.com/photo-1544003484-3cd181d17917?w=400&h=400&fit=crop&q=80', 12),
    -- Hostel Room
    ('Hostel Room', 'Extension Board, 4 Sockets', '1.5 m cord', 399.00, 'https://images.unsplash.com/photo-1581558775369-0fe7925f0035?w=400&h=400&fit=crop&q=80', 12),
    ('Hostel Room', 'Wooden Clothes Hangers', 'Pack of 4', 180.00, 'https://images.unsplash.com/photo-1519220279207-fddf068f2141?w=400&h=400&fit=crop&q=80', 12),
    ('Hostel Room', 'Cork Pin-up Board', '45 x 60 cm', 250.00, 'https://images.unsplash.com/photo-1570649236495-42fa5fe5c48b?w=400&h=400&fit=crop&q=80', 12),
    ('Hostel Room', 'Soft Bed Pillow', '1 piece', 349.00, 'https://images.unsplash.com/photo-1628746234641-28eb583a51b4?w=400&h=400&fit=crop&q=80', 12),
    ('Hostel Room', 'Warm Fairy Lights', '5 m', 199.00, 'https://images.unsplash.com/photo-1511461744085-90a4d1c66be3?w=400&h=400&fit=crop&q=80', 12),
    ('Hostel Room', 'Twin-Bell Alarm Clock', '1 unit', 279.00, 'https://images.unsplash.com/photo-1698502574196-6df6636782c0?w=400&h=400&fit=crop&q=80', 12),
    -- Personal Care
    ('Personal Care', 'Oil-Clear Glow Soap', '75 g', 55.00, 'https://images.openbeautyfacts.org/images/products/890/103/087/1030/front_en.6.400.jpg', 24),
    ('Personal Care', 'Strong & Long Shampoo', '80 ml', 62.00, 'https://images.openbeautyfacts.org/images/products/890/103/093/7163/front_en.8.400.jpg', 24),
    ('Personal Care', 'Oil Clear Lemon Face Wash', '50 ml', 80.00, 'https://images.openbeautyfacts.org/images/products/890/113/850/9217/front_en.3.400.jpg', 24),
    ('Personal Care', 'Original Germ Protection Soap', '100 g', 48.00, 'https://images.openfoodfacts.org/images/products/890/139/660/2309/front_en.3.400.jpg', 24),
    -- Laundry & Cleaning
    ('Laundry & Cleaning', 'Easy Wash Detergent Powder', '500 g', 70.00, 'https://images.openproductsfacts.org/images/products/890/910/602/6346/front_en.8.400.jpg', 24),
    ('Laundry & Cleaning', 'Matic Front Load Liquid', '1 L', 249.00, 'https://images.openfoodfacts.org/images/products/890/910/605/0426/front_en.3.400.jpg', 24),
    ('Laundry & Cleaning', 'Rin Liquid Detergent', '500 ml', 99.00, 'https://images.openproductsfacts.org/images/products/890/103/077/0876/front_en.3.400.jpg', 24),
    ('Laundry & Cleaning', 'Vim Dishwash Liquid Gel', '140 ml', 30.00, 'https://images.openproductsfacts.org/images/products/890/103/088/9875/front_en.5.400.jpg', 24),
    ('Laundry & Cleaning', 'Lizol Floor Cleaner', '750 ml', 199.00, 'https://images.openproductsfacts.org/images/products/890/139/611/8206/front_en.3.400.jpg', 24)
) AS v (category, name, quantity, price, image, stock)
JOIN public.category c ON c.name = v.category
WHERE NOT EXISTS (
  SELECT 1 FROM public.products p WHERE p.name = v.name AND p.category_id = c.id
);

SELECT c.name AS category, count(p.id) AS products
FROM public.category c
LEFT JOIN public.products p ON p.category_id = c.id
GROUP BY c.id, c.name
ORDER BY c.id;
