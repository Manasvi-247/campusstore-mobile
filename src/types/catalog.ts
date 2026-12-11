import type { Category } from '@/types/category';
import type { ProductDetails } from '@/types/product';

export type Catalog = {
  categories: Category[];
  products: ProductDetails[];
};
