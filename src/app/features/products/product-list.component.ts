import { confirmAction } from '../../shared/utils/confirm.util';
import { Component, OnInit } from '@angular/core';
import { Product, ProductPayload } from '../../core/models/product.model';
import { ProductService } from '../../core/services/product.service';
import { LoggerService } from '../../core/services/logger.service';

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
  draft: ProductPayload = {
    name: '', description: '', price: 0, stock: 0, active: true, category: '', sku: ''
  };

  constructor(
    private readonly api: ProductService,
    private readonly logger: LoggerService
  ) {}

  ngOnInit(): void { this.reload(); }

  reload(): void {
    this.loading = true;
    this.error = '';
  filter = '';
    this.api.getAll().subscribe({
      next: (items) => { this.products = items; this.loading = false; },
      error: () => { this.error = 'Unable to load products from Spring Boot API'; this.loading = false; }
    });
  }

  create(): void {
    if (this.saving) return;
    if (!this.draft.name.trim()) { this.error = 'Name is required'; return; }
    this.saving = true;
    this.api.create(this.draft).subscribe({
      next: () => {
        this.saving = false;
        this.draft = { name: '', description: '', price: 0, stock: 0, active: true, category: '', sku: '' };
        this.reload();
      },
      error: () => { this.saving = false; this.error = 'Create failed'; }
    });
  }

  get productCount(): number {
    return this.filtered().length;
  }

  filtered(): Product[] {
    const q = this.filter.trim().toLowerCase();
    if (!q) return this.products;
    return this.products.filter((p) => p.name.toLowerCase().includes(q) || (p.sku || '').toLowerCase().includes(q));
  }

  remove(id: number): void {
    if (!confirmAction('Delete this product?')) {
      return;
    }
    this.api.delete(id).subscribe({
      next: () => this.reload(),
      error: () => (this.error = 'Delete failed')
    });
  }
}
