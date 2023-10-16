import { Product } from '../../core/models/product.model';

export function upsertLocal(list: Product[], product: Product): Product[] {
  const index = list.findIndex((item) => item.id === product.id);
  if (index === -1) return [...list, product];
  const next = [...list];
  next[index] = product;
  return next;
}

export function removeLocal(list: Product[], id: number): Product[] {
  return list.filter((item) => item.id !== id);
}
