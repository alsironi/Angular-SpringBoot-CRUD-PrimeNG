export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  active: boolean;
  category?: string;
  sku?: string;
  createdAt?: string;
  updatedAt?: string;
}
export type ProductPayload = Omit<Product, 'id' | 'createdAt' | 'updatedAt'>;
