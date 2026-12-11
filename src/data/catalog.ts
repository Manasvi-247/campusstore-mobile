import db from '../../db.json';
import type { Category } from '@/types/category';
import { Product } from './products';

export type CatalogProduct = Product & {
  label: string;
  description: string;
  tags: string[];
  trending: boolean;
};

export type Catalog = {
  categories: Category[];
  products: CatalogProduct[];
};

export const CATALOG_API_URL =
  'https://raw.githubusercontent.com/Manasvi-247/campusstore-mobile/main/db.json';

export const savedCatalog: Catalog = db;
