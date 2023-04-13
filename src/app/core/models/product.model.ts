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
  deletedAt?: string | null;
}
export type ProductPayload = Omit<Product, 'id' | 'createdAt' | 'updatedAt'>;
