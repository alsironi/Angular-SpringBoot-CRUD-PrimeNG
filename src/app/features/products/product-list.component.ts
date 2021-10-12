import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap, takeUntil } from 'rxjs/operators';
import { Product, ProductPayload } from '../../core/models/product.model';
import { LoggerService } from '../../core/services/logger.service';
import { ProductService } from '../../core/services/product.service';
import { confirmAction } from '../../shared/utils/confirm.util';
import { downloadCsv, toCsv } from '../../shared/utils/csv.util';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit, OnDestroy {
  products: Product[] = [];
  loading = false;
  saving = false;
  error = '';
  filter = '';
  selected: Product | null = null;
  activeFilter: boolean | null = null;

  private readonly search$ = new Subject<string>();
  private readonly destroy$ = new Subject<void>();

  constructor(
    private readonly api: ProductService,
    private readonly logger: LoggerService
  ) {}

  ngOnInit(): void {
    this.search$
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        switchMap((term) => {
          this.loading = true;
          this.error = '';
          return this.api.getAll(term, this.activeFilter);
        }),
        takeUntil(this.destroy$)
      )
      .subscribe({
        next: (items) => {
          this.products = items;
          this.loading = false;
        },
        error: () => {
          this.error = 'Unable to load products from Spring Boot API';
          this.loading = false;
          this.logger.error('product.reload.failed');
        }
      });
    this.search$.next('');
  }

  get productCount(): number { return this.products.length; }

  onSearch(term: string): void {
    this.filter = term;
    this.search$.next(term);
  }

  onActiveFilter(value: string): void {
    this.activeFilter = value === 'all' ? null : value === 'true';
    this.reload();
  }

  reload(): void { this.search$.next(this.filter); }

  exportCsv(): void {
    downloadCsv('products.csv', toCsv(this.products as unknown as Record<string, unknown>[]));
  }

  onImported(rows: string[][]): void {
    const [, ...data] = rows;
    data.forEach((cols) => {
      const payload = {
        name: cols[0] || '',
        description: cols[1] || '',
        price: Number(cols[2] || 0),
        stock: Number(cols[3] || 0),
        active: cols[4] !== 'false',
        category: cols[5] || '',
        sku: cols[6] || ''
      };
      if (payload.name) {
        this.api.create(payload).subscribe({ next: () => this.reload() });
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

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
