import { activeCount, categoryFilter, filteredByCategory, productCount, productsSignal } from './product.state';

describe('product signals', () => {
  beforeEach(() => {
    productsSignal.set([
      { id: 1, name: 'A', description: '', price: 1, stock: 1, active: true },
      { id: 2, name: 'B', description: '', price: 2, stock: 2, active: false }
    ]);
  });

  it('counts all products', () => expect(productCount()).toBe(2));
  it('counts active products', () => expect(activeCount()).toBe(1));

  it('filters by category', () => {
    productsSignal.set([
      { id: 1, name: 'A', description: '', price: 1, stock: 1, active: true, category: 'Hardware' },
      { id: 2, name: 'B', description: '', price: 2, stock: 2, active: true, category: 'Software' }
    ]);
    categoryFilter.set('hard');
    expect(filteredByCategory().length).toBe(1);
  });
});
