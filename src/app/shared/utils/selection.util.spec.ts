import { toggleId } from './selection.util';

describe('toggleId', () => {
  it('adds missing ids', () => expect(toggleId([1], 2)).toEqual([1, 2]));
  it('removes existing ids', () => expect(toggleId([1, 2], 1)).toEqual([2]));
});
