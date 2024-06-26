import { Injectable, inject } from '@angular/core';
import { ProductService } from './product.service';

/** Compatibility facade used by shared enterprise modules. */
@Injectable({ providedIn: 'root' })
export class ResourceService {
  private readonly products = inject(ProductService);

  list(search?: string) {
    return this.products.getAll(search);
  }
}
