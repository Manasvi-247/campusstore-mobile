export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const products: Product[] = [
  {
    id: 'snk-maggi',
    categoryId: 'snacks',
    name: '2-Minute Masala Noodles',
    price: 14,
    quantity: '70 g',
    image:
      'https://images.openfoodfacts.org/images/products/890/105/885/1298/front_en.31.400.jpg',
  },
  {
    id: 'snk-parle-g',
    categoryId: 'snacks',
    name: 'Glucose Biscuits',
    price: 5,
    quantity: '45 g',
    image:
      'https://images.openfoodfacts.org/images/products/890/171/913/4845/front_en.11.400.jpg',
  },
  {
    id: 'snk-lays-magic-masala',
    categoryId: 'snacks',
    name: 'India\'s Magic Masala',
    price: 40,
    quantity: '90 g',
    image:
      'https://images.openfoodfacts.org/images/products/890/149/100/0789/front_en.30.400.jpg',
  },
  {
    id: 'snk-dairy-milk',
    categoryId: 'snacks',
    name: 'Dairy Milk Chocolate',
    price: 10,
    quantity: '13.2 g',
    image:
      'https://images.openfoodfacts.org/images/products/890/123/303/0548/front_en.16.400.jpg',
  },
  {
    id: 'snk-mad-angles',
    categoryId: 'snacks',
    name: 'Mad Angles Achaari Masti',
    price: 20,
    quantity: '30 g',
    image:
      'https://images.openfoodfacts.org/images/products/890/172/501/3677/front_en.7.400.jpg',
  },
  {
    id: 'snk-good-day',
    categoryId: 'snacks',
    name: 'Good Day Cashew Cookies',
    price: 20,
    quantity: '75 g',
    image:
      'https://images.openfoodfacts.org/images/products/890/106/315/1321/front_fr.3.400.jpg',
  },
  {
    id: 'snk-aloo-bhujia',
    categoryId: 'snacks',
    name: 'Aloo Bhujia',
    price: 55,
    quantity: '200 g',
    image:
      'https://images.openfoodfacts.org/images/products/890/406/321/8124/front_en.4.400.jpg',
  },
  {
    id: 'snk-hide-and-seek',
    categoryId: 'snacks',
    name: 'Hide & Seek Choco Chip',
    price: 30,
    quantity: '100 g',
    image:
      'https://images.openfoodfacts.org/images/products/890/171/911/7213/front_fr.15.400.jpg',
  },
  {
    id: 'snk-kitkat',
    categoryId: 'snacks',
    name: 'KitKat Wafer Bar',
    price: 20,
    quantity: '22.1 g',
    image:
      'https://images.openfoodfacts.org/images/products/890/105/801/5171/front_en.12.400.jpg',
  },
  {
    id: 'snk-marie-gold',
    categoryId: 'snacks',
    name: 'Marie Gold Biscuits',
    price: 10,
    quantity: '68 g',
    image:
      'https://images.openfoodfacts.org/images/products/890/106/316/2464/front_en.10.400.jpg',
  },
  {
    id: 'snk-dark-fantasy',
    categoryId: 'snacks',
    name: 'Dark Fantasy Choco Fills',
    price: 40,
    quantity: '75 g',
    image:
      'https://images.openfoodfacts.org/images/products/890/172/501/5916/front_en.4.400.jpg',
  },
  {
    id: 'drk-amul-kool',
    categoryId: 'drinks',
    name: 'Kool Kesar Milk',
    price: 25,
    quantity: '180 ml',
    image:
      'https://images.openfoodfacts.org/images/products/890/126/215/2211/front_en.43.400.jpg',
  },
  {
    id: 'drk-nescafe-classic',
    categoryId: 'drinks',
    name: 'Classic Instant Coffee',
    price: 175,
    quantity: '45 g',
    image:
      'https://images.openfoodfacts.org/images/products/89009949/front_en.4.400.jpg',
  },
  {
    id: 'drk-frooti',
    categoryId: 'drinks',
    name: 'Frooti Mango Drink',
    price: 10,
    quantity: '150 ml',
    image:
      'https://images.openfoodfacts.org/images/products/890/257/910/3415/front_en.20.400.jpg',
  },
  {
    id: 'drk-bisleri',
    categoryId: 'drinks',
    name: 'Packaged Drinking Water',
    price: 30,
    quantity: '2 L',
    image:
      'https://images.openfoodfacts.org/images/products/890/601/729/0064/front_en.16.400.jpg',
  },
  {
    id: 'drk-coca-cola',
    categoryId: 'drinks',
    name: 'Coca-Cola',
    price: 20,
    quantity: '250 ml',
    image:
      'https://images.openfoodfacts.org/images/products/890/176/401/2914/front_en.29.400.jpg',
  },
  {
    id: 'drk-tata-tea-gold',
    categoryId: 'drinks',
    name: 'Tata Tea Gold',
    price: 299,
    quantity: '500 g',
    image:
      'https://images.openfoodfacts.org/images/products/890/105/200/3723/front_en.4.400.jpg',
  },
  {
    id: 'sta-spiral-notebook',
    categoryId: 'stationery',
    name: 'Spiral Notebook, A5 Ruled',
    price: 60,
    quantity: '200 pages',
    image:
      'https://images.unsplash.com/photo-1612367980327-7454a7276aa7?w=400&h=400&fit=crop&q=80',
  },
  {
    id: 'sta-ballpoint-pen',
    categoryId: 'stationery',
    name: 'Ballpoint Pen',
    price: 25,
    quantity: '1 pen',
    image:
      'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=400&h=400&fit=crop&q=80',
  },
  {
    id: 'sta-highlighter',
    categoryId: 'stationery',
    name: 'Neon Highlighter',
    price: 45,
    quantity: '1 pen',
    image:
      'https://images.unsplash.com/photo-1616964666162-31f61986d9aa?w=400&h=400&fit=crop&q=80',
  },
  {
    id: 'sta-sticky-notes',
    categoryId: 'stationery',
    name: 'Sticky Notes, Yellow',
    price: 45,
    quantity: '100 sheets',
    image:
      'https://images.unsplash.com/photo-1580934174026-8142803ebb5b?w=400&h=400&fit=crop&q=80',
  },
  {
    id: 'sta-hb-pencils',
    categoryId: 'stationery',
    name: 'HB Pencils',
    price: 40,
    quantity: 'Pack of 10',
    image:
      'https://images.unsplash.com/photo-1667687435942-4fdff73a3ed6?w=400&h=400&fit=crop&q=80',
  },
  {
    id: 'sta-scissors',
    categoryId: 'stationery',
    name: 'Steel Scissors',
    price: 75,
    quantity: '1 pair',
    image:
      'https://images.unsplash.com/photo-1503792501406-2c40da09e1e2?w=400&h=400&fit=crop&q=80',
  },
  {
    id: 'sta-file-folders',
    categoryId: 'stationery',
    name: 'Pastel File Folders',
    price: 120,
    quantity: 'Set of 3',
    image:
      'https://images.unsplash.com/photo-1654610285929-a1b63280dd60?w=400&h=400&fit=crop&q=80',
  },
  {
    id: 'gear-wireless-headphones',
    categoryId: 'study-gear',
    name: 'Wireless Headphones',
    price: 1299,
    quantity: '1 unit',
    image:
      'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&h=400&fit=crop&q=80',
  },
  {
    id: 'gear-calculator',
    categoryId: 'study-gear',
    name: 'Scientific Calculator',
    price: 650,
    quantity: '1 unit',
    image:
      'https://images.unsplash.com/photo-1574607383077-47ddc2dc51c4?w=400&h=400&fit=crop&q=80',
  },
  {
    id: 'gear-desk-lamp',
    categoryId: 'study-gear',
    name: 'Desk Lamp, Adjustable Arm',
    price: 499,
    quantity: '1 unit',
    image:
      'https://images.unsplash.com/photo-1519219788971-8d9797e0928e?w=400&h=400&fit=crop&q=80',
  },
  {
    id: 'gear-backpack',
    categoryId: 'study-gear',
    name: 'College Backpack',
    price: 899,
    quantity: '25 L',
    image:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop&q=80',
  },
  {
    id: 'gear-usb-drive',
    categoryId: 'study-gear',
    name: 'USB Flash Drive',
    price: 349,
    quantity: '64 GB',
    image:
      'https://images.unsplash.com/photo-1587145820098-23e484e69816?w=400&h=400&fit=crop&q=80',
  },
  {
    id: 'gear-geometry-set',
    categoryId: 'study-gear',
    name: 'Ruler & Protractor Set',
    price: 80,
    quantity: '2 pieces',
    image:
      'https://images.unsplash.com/photo-1789369136673-1d585b2cfa62?w=400&h=400&fit=crop&q=80',
  },
  {
    id: 'btl-steel-bottle',
    categoryId: 'bottles',
    name: 'Steel Water Bottle',
    price: 349,
    quantity: '1 L',
    image:
      'https://images.unsplash.com/photo-1625708458528-802ec79b1ed8?w=400&h=400&fit=crop&q=80',
  },
  {
    id: 'btl-coffee-flask',
    categoryId: 'bottles',
    name: 'Insulated Coffee Flask',
    price: 425,
    quantity: '500 ml',
    image:
      'https://images.unsplash.com/photo-1616170919057-5946e5f0c9f6?w=400&h=400&fit=crop&q=80',
  },
  {
    id: 'btl-glass-bottle',
    categoryId: 'bottles',
    name: 'Glass Water Bottle',
    price: 199,
    quantity: '750 ml',
    image:
      'https://images.unsplash.com/photo-1591704951890-0862b2e98acb?w=400&h=400&fit=crop&q=80',
  },
  {
    id: 'btl-shaker',
    categoryId: 'bottles',
    name: 'Gym Shaker Bottle',
    price: 249,
    quantity: '600 ml',
    image:
      'https://images.unsplash.com/photo-1642539088032-41a1fb000bc5?w=400&h=400&fit=crop&q=80',
  },
  {
    id: 'btl-coffee-mug',
    categoryId: 'bottles',
    name: 'Ceramic Coffee Mug',
    price: 149,
    quantity: '350 ml',
    image:
      'https://images.unsplash.com/photo-1614767866551-fe60a95d0d19?w=400&h=400&fit=crop&q=80',
  },
  {
    id: 'btl-travel-tumbler',
    categoryId: 'bottles',
    name: 'Travel Tumbler',
    price: 299,
    quantity: '450 ml',
    image:
      'https://images.unsplash.com/photo-1544003484-3cd181d17917?w=400&h=400&fit=crop&q=80',
  },
  {
    id: 'room-extension-board',
    categoryId: 'room-essentials',
    name: 'Extension Board, 4 Sockets',
    price: 399,
    quantity: '1.5 m cord',
    image:
      'https://images.unsplash.com/photo-1581558775369-0fe7925f0035?w=400&h=400&fit=crop&q=80',
  },
  {
    id: 'room-hangers',
    categoryId: 'room-essentials',
    name: 'Wooden Clothes Hangers',
    price: 180,
    quantity: 'Pack of 4',
    image:
      'https://images.unsplash.com/photo-1519220279207-fddf068f2141?w=400&h=400&fit=crop&q=80',
  },
  {
    id: 'room-cork-board',
    categoryId: 'room-essentials',
    name: 'Cork Pin-up Board',
    price: 250,
    quantity: '45 x 60 cm',
    image:
      'https://images.unsplash.com/photo-1570649236495-42fa5fe5c48b?w=400&h=400&fit=crop&q=80',
  },
  {
    id: 'room-pillow',
    categoryId: 'room-essentials',
    name: 'Soft Bed Pillow',
    price: 349,
    quantity: '1 piece',
    image:
      'https://images.unsplash.com/photo-1628746234641-28eb583a51b4?w=400&h=400&fit=crop&q=80',
  },
  {
    id: 'room-fairy-lights',
    categoryId: 'room-essentials',
    name: 'Warm Fairy Lights',
    price: 199,
    quantity: '5 m',
    image:
      'https://images.unsplash.com/photo-1511461744085-90a4d1c66be3?w=400&h=400&fit=crop&q=80',
  },
  {
    id: 'room-alarm-clock',
    categoryId: 'room-essentials',
    name: 'Twin-Bell Alarm Clock',
    price: 279,
    quantity: '1 unit',
    image:
      'https://images.unsplash.com/photo-1698502574196-6df6636782c0?w=400&h=400&fit=crop&q=80',
  },
  {
    id: 'care-pears-soap',
    categoryId: 'personal-care',
    name: 'Oil-Clear Glow Soap',
    price: 55,
    quantity: '75 g',
    image:
      'https://images.openbeautyfacts.org/images/products/890/103/087/1030/front_en.6.400.jpg',
  },
  {
    id: 'care-clinic-plus',
    categoryId: 'personal-care',
    name: 'Strong & Long Shampoo',
    price: 62,
    quantity: '80 ml',
    image:
      'https://images.openbeautyfacts.org/images/products/890/103/093/7163/front_en.8.400.jpg',
  },
  {
    id: 'care-himalaya-face-wash',
    categoryId: 'personal-care',
    name: 'Oil Clear Lemon Face Wash',
    price: 80,
    quantity: '50 ml',
    image:
      'https://images.openbeautyfacts.org/images/products/890/113/850/9217/front_en.3.400.jpg',
  },
  {
    id: 'care-dettol-soap',
    categoryId: 'personal-care',
    name: 'Original Germ Protection Soap',
    price: 48,
    quantity: '100 g',
    image:
      'https://images.openfoodfacts.org/images/products/890/139/660/2309/front_en.3.400.jpg',
  },
  {
    id: 'clean-surf-easy-wash',
    categoryId: 'laundry',
    name: 'Easy Wash Detergent Powder',
    price: 70,
    quantity: '500 g',
    image:
      'https://images.openproductsfacts.org/images/products/890/910/602/6346/front_en.8.400.jpg',
  },
  {
    id: 'clean-surf-matic',
    categoryId: 'laundry',
    name: 'Matic Front Load Liquid',
    price: 249,
    quantity: '1 L',
    image:
      'https://images.openfoodfacts.org/images/products/890/910/605/0426/front_en.3.400.jpg',
  },
  {
    id: 'clean-rin-liquid',
    categoryId: 'laundry',
    name: 'Rin Liquid Detergent',
    price: 99,
    quantity: '500 ml',
    image:
      'https://images.openproductsfacts.org/images/products/890/103/077/0876/front_en.3.400.jpg',
  },
  {
    id: 'clean-vim-gel',
    categoryId: 'laundry',
    name: 'Vim Dishwash Liquid Gel',
    price: 30,
    quantity: '140 ml',
    image:
      'https://images.openproductsfacts.org/images/products/890/103/088/9875/front_en.5.400.jpg',
  },
  {
    id: 'clean-lizol',
    categoryId: 'laundry',
    name: 'Lizol Floor Cleaner',
    price: 199,
    quantity: '750 ml',
    image:
      'https://images.openproductsfacts.org/images/products/890/139/611/8206/front_en.3.400.jpg',
  },
];
