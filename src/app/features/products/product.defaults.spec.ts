import { createProductDraft } from './product.defaults';

describe('createProductDraft', () => {
  it('returns inactive-safe defaults', () => {
    const draft = createProductDraft();
    expect(draft.active).toBeTrue();
    expect(draft.price).toBe(0);
    expect(draft.name).toBe('');
  });
});
