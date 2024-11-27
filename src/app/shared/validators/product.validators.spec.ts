import { FormControl } from '@angular/forms';
import { stockInteger } from './product.validators';

describe('stockInteger', () => {
  it('rejects empty values', () => {
    expect(stockInteger()(new FormControl(''))).toEqual({ stockInteger: true });
  });

  it('accepts integers', () => {
    expect(stockInteger()(new FormControl(3))).toBeNull();
  });
});
