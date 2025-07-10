import { FormControl, FormGroup, Validators } from '@angular/forms';
import { priceNotNegative, skuPattern, stockInteger } from '../../shared/validators/product.validators';

export type ProductFormGroup = FormGroup<{
  name: FormControl<string>;
  description: FormControl<string>;
  price: FormControl<number>;
  stock: FormControl<number>;
  active: FormControl<boolean>;
  category: FormControl<string>;
  sku: FormControl<string>;
}>;

export function createProductForm(): ProductFormGroup {
  return new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(2)] }),
    description: new FormControl('', { nonNullable: true }),
    price: new FormControl(0, { nonNullable: true, validators: [Validators.required, priceNotNegative()] }),
    stock: new FormControl(0, { nonNullable: true, validators: [Validators.required, stockInteger()] }),
    active: new FormControl(true, { nonNullable: true }),
    category: new FormControl('', { nonNullable: true }),
    sku: new FormControl('', { nonNullable: true, validators: [skuPattern()] })
  });
}
