export type Product = {
  id: string;
  name: string;
  image: string;
  category_id: string;
  quantity: string;
  price: number;
};

export type ProductDetails = Product & {
  label: string;
  description: string;
  tags: string[];
  trending: boolean;
};
