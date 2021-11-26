import { sortByField } from './sort.util';

describe('sortByField', () => {
  it('sorts ascending by name', () => {
    const sorted = sortByField([{ name: 'b' }, { name: 'a' }], 'name');
    expect(sorted[0].name).toBe('a');
  });
});
