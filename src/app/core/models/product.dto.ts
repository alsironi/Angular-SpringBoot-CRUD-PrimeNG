export interface ProductDto {
  id: number;
  name: string;
  description: string | null;
  price: number;
  stock: number;
  active: boolean;
  category?: string | null;
  sku?: string | null;
  created_at?: string;
  updated_at?: string;
  deleted_at?: string | null;
}

export interface ProductDtoPayload {
  name: string;
  description: string | null;
  price: number;
  stock: number;
  active: boolean;
  category?: string | null;
  sku?: string | null;
}
