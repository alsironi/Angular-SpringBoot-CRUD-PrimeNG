import { ProductPayload } from '../../core/models/product.model';

export function createProductDraft(): ProductPayload {
  return {
    name: '',
    description: '',
    price: 0,
    stock: 0,
    active: true,
    category: '',
    sku: ''
  };
}
