import type { Category } from '@/types/category';
import type { Product, ProductDetails } from '@/types/product';

type CategoryRow = { id: number | string; name: string; image: string };
type ProductRow = {
  id: number | string;
  name: string;
  image: string;
  category_id: number | string;
  quantity: string;
  price: number | string;
};
type ProductDetailsRow = ProductRow & {
  label?: string | null;
  description?: string | null;
  tags?: string[] | null;
  trending?: boolean | null;
};

export const toCategory = (row: CategoryRow): Category => ({
  id: String(row.id),
  name: row.name,
  image: row.image,
});

export const toProduct = (row: ProductRow): Product => ({
  id: String(row.id),
  name: row.name,
  image: row.image,
  category_id: String(row.category_id),
  quantity: row.quantity,
  price: Number(row.price),
});

export const toProductDetails = (row: ProductDetailsRow): ProductDetails => ({
  ...toProduct(row),
  label: row.label ?? '',
  description: row.description ?? '',
  tags: row.tags ?? [],
  trending: Boolean(row.trending),
});

export const withoutDetails = (product: Product): ProductDetails => ({
  ...product,
  label: '',
  description: '',
  tags: [],
  trending: false,
});

export const friendlyError = (message: string) =>
  /failed to fetch|network request failed/i.test(message)
    ? 'Cannot reach CampusStore right now. Check your internet connection.'
    : message;
