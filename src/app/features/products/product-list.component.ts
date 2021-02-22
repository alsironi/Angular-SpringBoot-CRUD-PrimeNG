import { Component, OnInit } from '@angular/core';
import { Product, ProductPayload } from '../../core/models/product.model';
import { LoggerService } from '../../core/services/logger.service';
import { ProductService } from '../../core/services/product.service';
import { confirmAction } from '../../shared/utils/confirm.util';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  loading = false;
  saving = false;
  error = '';
  filter = '';
  selected: Product | null = null;

  constructor(
    private readonly api: ProductService,
    private readonly logger: LoggerService
  ) {}

  ngOnInit(): void { this.reload(); }

  get productCount(): number { return this.filtered().length; }

  filtered(): Product[] {
    const q = this.filter.trim().toLowerCase();
    if (!q) return this.products;
    return this.products.filter((p) => p.name.toLowerCase().includes(q) || (p.sku || '').toLowerCase().includes(q));
  }

  reload(): void {
    this.loading = true;
    this.error = '';
    this.api.getAll().subscribe({
      next: (items) => { this.products = items; this.loading = false; },
      error: () => {
        this.error = 'Unable to load products from Spring Boot API';
        this.loading = false;
        this.logger.error('product.reload.failed');
      }
    });
  }

  edit(product: Product): void { this.selected = product; }
  clearSelection(): void { this.selected = null; }

  onSave(payload: ProductPayload): void {
    if (this.saving) return;
    this.saving = true;
    const req$ = this.selected ? this.api.update(this.selected.id, payload) : this.api.create(payload);
    req$.subscribe({
      next: () => { this.saving = false; this.selected = null; this.reload(); },
      error: () => { this.saving = false; this.error = 'Save failed'; }
    });
  }

  remove(id: number): void {
    if (!confirmAction('Delete this product?')) return;
    this.api.delete(id).subscribe({
      next: () => this.reload(),
      error: () => (this.error = 'Delete failed')
    });
  }
}
