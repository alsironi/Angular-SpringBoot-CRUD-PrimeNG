import { Product, ProductPayload } from '../models/product.model';
import { ProductDto, ProductDtoPayload } from '../models/product.dto';

export function toProduct(dto: ProductDto): Product {
  return {
    id: dto.id,
    name: dto.name,
    description: dto.description ?? '',
    price: dto.price,
    stock: dto.stock,
    active: dto.active,
    category: dto.category ?? undefined,
    sku: dto.sku ?? undefined,
    createdAt: dto.created_at,
    updatedAt: dto.updated_at,
    deletedAt: dto.deleted_at
  };
}

export function toDtoPayload(payload: ProductPayload): ProductDtoPayload {
  return {
    name: payload.name.trim(),
    description: payload.description?.trim() ? payload.description.trim() : null,
    price: payload.price,
    stock: payload.stock,
    active: payload.active,
    category: payload.category?.trim() || null,
    sku: payload.sku?.trim() || null
  };
}

export function asProduct(product: Product): Product {
  return { ...product, description: product.description ?? '' };
}
