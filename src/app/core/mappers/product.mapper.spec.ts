import { toDtoPayload, toProduct } from './product.mapper';

describe('product.mapper', () => {
  it('maps snake_case DTO fields', () => {
    const product = toProduct({
      id: 1, name: 'Laptop', description: null, price: 999, stock: 2, active: true,
      created_at: '2024-01-01T00:00:00Z'
    });
    expect(product.description).toBe('');
    expect(product.createdAt).toBe('2024-01-01T00:00:00Z');
  });

  it('trims write payload values', () => {
    const dto = toDtoPayload({
      name: '  Chair  ', description: '  ', price: 50, stock: 1, active: true, category: ' ', sku: ' C1 '
    });
    expect(dto.name).toBe('Chair');
    expect(dto.description).toBeNull();
    expect(dto.sku).toBe('C1');
  });
});
