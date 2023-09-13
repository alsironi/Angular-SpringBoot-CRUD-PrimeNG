import { asProduct } from './product.mapper';

describe('asProduct', () => {
  it('normalizes missing description', () => {
    const product = asProduct({
      id: 1, name: 'X', description: undefined as unknown as string,
      price: 1, stock: 1, active: true
    });
    expect(product.description).toBe('');
  });
});
