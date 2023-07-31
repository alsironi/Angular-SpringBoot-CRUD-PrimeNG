import { Product } from '../models/product.model';

/** Identity mapper kept for Angular 16; replaced by DTO mapping in Angular 18. */
export function asProduct(product: Product): Product {
  return { ...product, description: product.description ?? '' };
}
