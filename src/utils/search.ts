import type { Category } from '@/types/category';
import type { ProductDetails } from '@/types/product';

function score(product: ProductDetails, query: string) {
  const name = product.name.toLowerCase();
  if (name.startsWith(query)) return 4;
  if (name.includes(query)) return 3;
  if (product.label.toLowerCase().includes(query)) return 2;
  if (product.tags.some((tag) => tag.includes(query))) return 1;
  return 0;
}

export function searchProducts(products: ProductDetails[], categories: Category[], query: string) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [];
  const words = normalized.split(/\s+/);

  return products
    .filter((product) => {
      const categoryName = categories.find((item) => item.id === product.category_id)?.name ?? '';
      const haystack = [product.name, product.label, categoryName, ...product.tags]
        .join(' ')
        .toLowerCase();
      return words.every((word) => haystack.includes(word));
    })
    .sort((a, b) => score(b, normalized) - score(a, normalized) || a.name.localeCompare(b.name));
}
