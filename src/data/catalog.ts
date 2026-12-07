import db from '../../db.json';
import { Category } from './categories';

export type Product = {
  id: string;
  categoryId: string;
  name: string;
  label: string;
  quantity: string;
  price: number;
  image: string;
  description: string;
  tags: string[];
  trending: boolean;
};

export type Catalog = {
  categories: Category[];
  products: Product[];
};

export const CATALOG_API_URL =
  'https://raw.githubusercontent.com/Manasvi-247/campusstore-mobile/main/db.json';

export const savedCatalog: Catalog = db;
