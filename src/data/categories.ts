export type Category = {
  id: string;
  name: string;
  image: string;
};

export const categories: Category[] = [
  {
    id: 'snacks',
    name: 'Late Night Snacks',
    image: 'https://images.openfoodfacts.org/images/products/890/105/885/1298/front_en.31.400.jpg',
  },
  {
    id: 'drinks',
    name: 'Drinks & Chai',
    image: 'https://images.openfoodfacts.org/images/products/890/257/910/3415/front_en.20.400.jpg',
  },
  {
    id: 'stationery',
    name: 'Stationery',
    image: 'https://images.unsplash.com/photo-1612367980327-7454a7276aa7?w=400&h=400&fit=crop&q=80',
  },
  {
    id: 'study-gear',
    name: 'Study Gear',
    image: 'https://images.unsplash.com/photo-1574607383077-47ddc2dc51c4?w=400&h=400&fit=crop&q=80',
  },
  {
    id: 'bottles',
    name: 'Bottles & Mugs',
    image: 'https://images.unsplash.com/photo-1625708458528-802ec79b1ed8?w=400&h=400&fit=crop&q=80',
  },
  {
    id: 'room-essentials',
    name: 'Hostel Room',
    image: 'https://images.unsplash.com/photo-1511461744085-90a4d1c66be3?w=400&h=400&fit=crop&q=80',
  },
  {
    id: 'personal-care',
    name: 'Personal Care',
    image: 'https://images.openfoodfacts.org/images/products/890/139/660/2309/front_en.3.400.jpg',
  },
  {
    id: 'laundry',
    name: 'Laundry & Cleaning',
    image: 'https://images.openfoodfacts.org/images/products/890/910/605/0426/front_en.3.400.jpg',
  },
];
