-- CampusStore browsing extras (after Assignment 10)
-- Adds the details used by the trending strip, product search and product sheet,
-- so the app can drop its bundled db.json. Safe to re-run.

ALTER TABLE public.products
  ADD COLUMN IF NOT EXISTS label text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS description text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS tags text[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS trending boolean NOT NULL DEFAULT false;

UPDATE public.products p
SET label = v.label, description = v.description, tags = v.tags, trending = v.trending
FROM (
  VALUES
    ('Late Night Snacks', '2-Minute Masala Noodles', 'Maggi', 'The hostel classic. Ready in two minutes with the iconic masala tastemaker, perfect for late night study breaks.', ARRAY['maggi', 'noodles', 'instant', 'masala', 'maggie', 'late night']::text[], true),
    ('Late Night Snacks', 'Glucose Biscuits', 'Parle-G', 'Crunchy glucose biscuits that go with every cup of chai between lectures.', ARRAY['parle', 'biscuits', 'chai', 'glucose', 'cheap']::text[], true),
    ('Late Night Snacks', 'India''s Magic Masala', 'Lay''s', 'Tangy, spicy potato chips. The go-to snack for movie nights in the hostel.', ARRAY['lays', 'chips', 'crisps', 'masala', 'potato']::text[], true),
    ('Late Night Snacks', 'Dairy Milk Chocolate', 'Cadbury', 'Creamy milk chocolate for small celebrations after a tough quiz.', ARRAY['cadbury', 'chocolate', 'dairy milk', 'sweet']::text[], true),
    ('Late Night Snacks', 'Mad Angles Achaari Masti', 'Bingo', 'Triangle chips with a tangy achaari punch. Dangerously easy to finish in one lecture.', ARRAY['bingo', 'chips', 'achaari', 'namkeen', 'triangle']::text[], false),
    ('Late Night Snacks', 'Good Day Cashew Cookies', 'Britannia', 'Buttery cookies loaded with cashew bits. A sweet start to an early morning class.', ARRAY['britannia', 'cookies', 'biscuits', 'cashew']::text[], false),
    ('Late Night Snacks', 'Aloo Bhujia', 'Haldiram''s', 'Crispy, spicy potato sev. Sprinkle on Maggi or snack straight from the pack.', ARRAY['haldiram', 'bhujia', 'namkeen', 'sev', 'spicy']::text[], false),
    ('Late Night Snacks', 'Hide & Seek Choco Chip', 'Parle', 'Chocolate chip cookies that disappear fast once you open the pack in a group study.', ARRAY['parle', 'cookies', 'chocolate', 'choco chip', 'biscuits']::text[], false),
    ('Late Night Snacks', 'KitKat Wafer Bar', 'Nestle', 'Crispy wafer fingers in milk chocolate. Have a break between chapters.', ARRAY['nestle', 'kitkat', 'chocolate', 'wafer']::text[], false),
    ('Late Night Snacks', 'Marie Gold Biscuits', 'Britannia', 'Light, crisp tea time biscuits. The safe choice for every chai break.', ARRAY['britannia', 'marie', 'biscuits', 'tea time', 'light']::text[], false),
    ('Late Night Snacks', 'Dark Fantasy Choco Fills', 'Sunfeast', 'Cookies with a molten chocolate centre. A treat after submitting an assignment.', ARRAY['sunfeast', 'cookies', 'chocolate', 'choco fills', 'dessert']::text[], false),
    ('Drinks & Chai', 'Kool Kesar Milk', 'Amul', 'Chilled saffron flavoured milk in a handy bottle. A quick energy boost on the walk to class.', ARRAY['amul', 'milk', 'kesar', 'flavoured milk', 'cold']::text[], true),
    ('Drinks & Chai', 'Classic Instant Coffee', 'Nescafe', 'Rich instant coffee for exam season. Just add hot water or milk.', ARRAY['nescafe', 'coffee', 'instant', 'caffeine', 'exam']::text[], true),
    ('Drinks & Chai', 'Frooti Mango Drink', 'Parle Agro', 'The mango drink everyone grew up with, now fuelling your campus walks.', ARRAY['frooti', 'mango', 'juice', 'tetra pack', 'cold']::text[], false),
    ('Drinks & Chai', 'Packaged Drinking Water', 'Bisleri', 'Sealed mineral water for your room. Stay hydrated through long study sessions.', ARRAY['bisleri', 'water', 'mineral water', 'hydration']::text[], false),
    ('Drinks & Chai', 'Coca-Cola', 'Coca-Cola', 'Chilled cola for match nights and post exam celebrations.', ARRAY['coke', 'coca cola', 'cola', 'soft drink', 'cold drink']::text[], false),
    ('Drinks & Chai', 'Tata Tea Gold', 'Tata', 'Strong, aromatic tea leaves for kettle chai in the hostel room.', ARRAY['tata', 'tea', 'chai', 'leaves', 'kettle']::text[], false),
    ('Stationery', 'Spiral Notebook, A5 Ruled', 'Stationery', 'Ruled A5 notebook with a sturdy spiral binding that lies flat for neat lecture notes.', ARRAY['notebook', 'notes', 'ruled', 'spiral', 'a5']::text[], true),
    ('Stationery', 'Ballpoint Pen', 'Stationery', 'Smooth writing ballpoint pen with blue ink for exams and assignments.', ARRAY['pen', 'ballpoint', 'blue ink', 'exam', 'writing']::text[], true),
    ('Stationery', 'Neon Highlighter', 'Stationery', 'Bright neon highlighter to mark the important bits before the exam.', ARRAY['highlighter', 'marker', 'neon', 'notes']::text[], false),
    ('Stationery', 'Sticky Notes, Yellow', 'Stationery', 'Self adhesive notes for reminders on your desk, laptop and textbooks.', ARRAY['sticky notes', 'post it', 'reminders', 'notes']::text[], false),
    ('Stationery', 'HB Pencils', 'Stationery', 'Classic HB pencils for diagrams, rough work and drawing labs.', ARRAY['pencil', 'hb', 'drawing', 'rough work']::text[], false),
    ('Stationery', 'Steel Scissors', 'Stationery', 'Sharp steel scissors for projects, posters and opening stubborn packets.', ARRAY['scissors', 'cutting', 'craft', 'project']::text[], false),
    ('Stationery', 'Pastel File Folders', 'Stationery', 'Colour coded folders to keep assignments and lab records sorted.', ARRAY['folder', 'file', 'assignments', 'documents', 'organiser']::text[], false),
    ('Study Gear', 'Wireless Headphones', 'Study gear', 'Over ear wireless headphones to block out hostel noise while you study.', ARRAY['headphones', 'headset', 'wireless', 'music', 'noise']::text[], true),
    ('Study Gear', 'Scientific Calculator', 'Study gear', 'Exam approved scientific calculator for maths, physics and engineering papers.', ARRAY['calculator', 'scientific', 'maths', 'exam', 'engineering']::text[], false),
    ('Study Gear', 'Desk Lamp, Adjustable Arm', 'Study gear', 'Adjustable desk lamp so you can study late without waking your roommate.', ARRAY['lamp', 'light', 'desk', 'study', 'night']::text[], false),
    ('Study Gear', 'College Backpack', 'Study gear', 'Padded backpack with a laptop sleeve for the daily trip to class.', ARRAY['backpack', 'bag', 'laptop bag', 'college']::text[], false),
    ('Study Gear', 'USB Flash Drive', 'Study gear', 'Pocket sized pen drive for project files and last minute printouts.', ARRAY['pendrive', 'usb', 'flash drive', 'storage']::text[], false),
    ('Study Gear', 'Ruler & Protractor Set', 'Study gear', 'Ruler and protractor for engineering drawing and graph work.', ARRAY['ruler', 'protractor', 'geometry', 'drawing', 'scale']::text[], false),
    ('Bottles & Mugs', 'Steel Water Bottle', 'Bottles', 'Leak proof stainless steel bottle that keeps water cool through a full day on campus.', ARRAY['bottle', 'steel', 'water bottle', 'leak proof']::text[], true),
    ('Bottles & Mugs', 'Insulated Coffee Flask', 'Bottles', 'Keeps chai or coffee hot through a three hour lab.', ARRAY['flask', 'thermos', 'coffee', 'hot', 'insulated']::text[], false),
    ('Bottles & Mugs', 'Glass Water Bottle', 'Bottles', 'Clear glass bottle that keeps water tasting fresh on your desk.', ARRAY['glass', 'bottle', 'water']::text[], false),
    ('Bottles & Mugs', 'Gym Shaker Bottle', 'Bottles', 'Shaker bottle for protein after the campus gym session.', ARRAY['shaker', 'gym', 'protein', 'bottle']::text[], false),
    ('Bottles & Mugs', 'Ceramic Coffee Mug', 'Bottles', 'A solid ceramic mug for the late night coffee ritual.', ARRAY['mug', 'cup', 'coffee', 'ceramic']::text[], false),
    ('Bottles & Mugs', 'Travel Tumbler', 'Bottles', 'Slim tumbler that fits in your bag''s side pocket.', ARRAY['tumbler', 'travel', 'bottle', 'sipper']::text[], false),
    ('Hostel Room', 'Extension Board, 4 Sockets', 'Room', 'Charge your laptop, phone and kettle from one corner of the room.', ARRAY['extension', 'power', 'socket', 'charger', 'plug']::text[], false),
    ('Hostel Room', 'Wooden Clothes Hangers', 'Room', 'Sturdy hangers to keep your formals ready for presentations.', ARRAY['hangers', 'clothes', 'wardrobe', 'cupboard']::text[], false),
    ('Hostel Room', 'Cork Pin-up Board', 'Room', 'Pin up your timetable, photos and to do lists above the desk.', ARRAY['cork board', 'notice board', 'pins', 'timetable']::text[], false),
    ('Hostel Room', 'Soft Bed Pillow', 'Room', 'Fluffy pillow for a proper power nap between classes.', ARRAY['pillow', 'bed', 'sleep', 'bedding']::text[], false),
    ('Hostel Room', 'Warm Fairy Lights', 'Room', 'Warm string lights that make any hostel room feel cosy.', ARRAY['fairy lights', 'lights', 'decor', 'string lights']::text[], false),
    ('Hostel Room', 'Twin-Bell Alarm Clock', 'Room', 'Loud twin bell alarm for the 8 AM class you cannot miss.', ARRAY['alarm', 'clock', 'wake up', 'morning']::text[], false),
    ('Personal Care', 'Oil-Clear Glow Soap', 'Pears', 'Gentle glycerine soap for a fresh start before the 8 AM lecture.', ARRAY['pears', 'soap', 'bath', 'glycerine']::text[], false),
    ('Personal Care', 'Strong & Long Shampoo', 'Clinic Plus', 'Everyday shampoo in a travel friendly bottle for the hostel bathroom.', ARRAY['clinic plus', 'shampoo', 'hair', 'bath']::text[], false),
    ('Personal Care', 'Oil Clear Lemon Face Wash', 'Himalaya', 'Lemon face wash that clears the oil after a long day on campus.', ARRAY['himalaya', 'face wash', 'skin care', 'lemon']::text[], false),
    ('Personal Care', 'Original Germ Protection Soap', 'Dettol', 'Trusted antiseptic soap for shared hostel bathrooms.', ARRAY['dettol', 'soap', 'antiseptic', 'hygiene']::text[], false),
    ('Laundry & Cleaning', 'Easy Wash Detergent Powder', 'Surf Excel', 'Detergent powder for the weekly bucket wash of uniforms and jeans.', ARRAY['surf excel', 'detergent', 'washing powder', 'laundry']::text[], false),
    ('Laundry & Cleaning', 'Matic Front Load Liquid', 'Surf Excel', 'Liquid detergent for the hostel washing machine. Tough on stains.', ARRAY['surf excel', 'liquid detergent', 'washing machine', 'laundry']::text[], false),
    ('Laundry & Cleaning', 'Rin Liquid Detergent', 'Rin', 'Brightening liquid detergent for whites and college shirts.', ARRAY['rin', 'liquid detergent', 'whites', 'laundry']::text[], false),
    ('Laundry & Cleaning', 'Vim Dishwash Liquid Gel', 'Vim', 'Lemon dishwash gel for mugs, lunch boxes and the shared kitchen.', ARRAY['vim', 'dishwash', 'utensils', 'lemon']::text[], false),
    ('Laundry & Cleaning', 'Lizol Floor Cleaner', 'Lizol', 'Disinfectant floor cleaner to keep the room fresh during exam season.', ARRAY['lizol', 'floor cleaner', 'disinfectant', 'cleaning']::text[], false)
) AS v (category, name, label, description, tags, trending)
JOIN public.category c ON c.name = v.category
WHERE p.name = v.name AND p.category_id = c.id;

SELECT count(*) FILTER (WHERE label <> '') AS with_label,
       count(*) FILTER (WHERE trending) AS trending,
       count(*) AS total
FROM public.products;
