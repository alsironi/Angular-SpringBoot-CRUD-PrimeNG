import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function priceNotNegative(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null =>
    Number(control.value) < 0 ? { priceNotNegative: true } : null;
}

export function stockInteger(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (control.value === '' || control.value === null || control.value === undefined) {
      return { stockInteger: true };
    }
    return !Number.isInteger(Number(control.value)) ? { stockInteger: true } : null;
  };
}

export function skuPattern(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = String(control.value ?? '').trim();
    if (!value) return null;
    return /^[A-Z0-9-]+$/i.test(value) ? null : { skuPattern: true };
  };
}
