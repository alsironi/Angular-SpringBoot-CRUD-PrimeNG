import { Injectable, computed } from '@angular/core';
import { Product } from '../../core/models/product.model';
import { productsSignal, productCount, loadingSignal, errorSignal } from './product.state';

@Injectable({ providedIn: 'root' })
export class ProductStore {
  readonly items = productsSignal;
  readonly count = productCount;
  readonly loading = loadingSignal;
  readonly error = errorSignal;
  readonly hasItems = computed(() => this.count() > 0);

  setAll(products: Product[]): void {
    productsSignal.set(products);
  }
}
