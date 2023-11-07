import { removeLocal, upsertLocal } from './product-optimistic';

describe('product-optimistic', () => {
  const sample = [
    { id: 1, name: 'A', description: '', price: 1, stock: 1, active: true },
    { id: 2, name: 'B', description: '', price: 2, stock: 2, active: true }
  ];

  it('removes by id', () => expect(removeLocal(sample, 1).length).toBe(1));
  it('upserts existing', () => {
    const next = upsertLocal(sample, { ...sample[0], name: 'AA' });
    expect(next[0].name).toBe('AA');
  });
});
