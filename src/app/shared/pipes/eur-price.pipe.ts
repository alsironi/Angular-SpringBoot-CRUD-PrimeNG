import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'eurPrice', standalone: true })
export class EurPricePipe implements PipeTransform {
  transform(value: number): string {
    return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(value || 0);
  }
}
