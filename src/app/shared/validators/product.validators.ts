import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function priceNotNegative(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null =>
    Number(control.value) < 0 ? { priceNotNegative: true } : null;
}

export function stockInteger(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null =>
    !Number.isInteger(Number(control.value)) ? { stockInteger: true } : null;
}
