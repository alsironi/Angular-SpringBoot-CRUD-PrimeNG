import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap, takeUntil } from 'rxjs/operators';
import { Product, ProductPayload } from '../../core/models/product.model';
import { LoggerService } from '../../core/services/logger.service';
import { PermissionService } from '../../core/services/permission.service';
import { ProductService } from '../../core/services/product.service';
import { EurPricePipe } from '../../shared/pipes/eur-price.pipe';
import { confirmAction } from '../../shared/utils/confirm.util';
import { downloadCsv, toCsv } from '../../shared/utils/csv.util';
import { toUserMessage } from '../../shared/utils/error-message.util';
import { ProductFormComponent } from './product-form.component';
import { ProductImportComponent } from './product-import.component';
import { BulkActionsComponent } from './bulk-actions.component';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, EurPricePipe, ProductFormComponent, ProductImportComponent, BulkActionsComponent],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductListComponent implements OnInit, OnDestroy {
  products: Product[] = [];
  loading = false;
  saving = false;
  error = '';
  filter = '';
  selected: Product | null = null;
  selectedIds: number[] = [];
  activeFilter: boolean | null = null;

  private readonly search$ = new Subject<string>();
  private readonly destroy$ = new Subject<void>();

  constructor(
    private readonly api: ProductService,
    private readonly logger: LoggerService,
    private readonly cdr: ChangeDetectorRef,
    readonly permissions: PermissionService
  ) {}

  ngOnInit(): void {
    this.search$.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      // switchMap cancels previous HTTP calls when the user types quickly
      switchMap((term) => {
        this.loading = true;
        this.error = '';
        this.cdr.markForCheck();
        return this.api.getAll(term, this.activeFilter);
      }),
      takeUntil(this.destroy$)
    ).subscribe({
      next: (items) => { this.products = items; this.loading = false; this.cdr.markForCheck(); },
      error: () => {
        this.error = toUserMessage('Unable to load products from Spring Boot API');
        this.loading = false;
        this.logger.error('product.reload.failed');
        this.cdr.markForCheck();
      }
    });
    this.search$.next('');
  }

  get productCount(): number { return this.products.length; }
  trackById(_: number, p: Product): number { return p.id; }
  onSearch(term: string): void { this.filter = term; this.search$.next(term); }
  onActiveFilter(value: string): void {
    this.activeFilter = value === 'all' ? null : value === 'true';
    this.reload();
  }
  reload(): void { this.search$.next(this.filter); }
  edit(product: Product): void { this.selected = product; }
  clearSelection(): void { this.selected = null; }
  exportCsv(): void { downloadCsv('products.csv', toCsv(this.products as unknown as Record<string, unknown>[])); }
  onImported(rows: string[][]): void {
    const [, ...data] = rows;
    data.forEach((cols) => {
      const payload = {
        name: cols[0] || '', description: cols[1] || '', price: Number(cols[2] || 0),
        stock: Number(cols[3] || 0), active: cols[4] !== 'false', category: cols[5] || '', sku: cols[6] || ''
      };
      if (payload.name) this.api.create(payload).subscribe({ next: () => this.reload() });
    });
  }
  onSave(payload: ProductPayload): void {
    if (this.saving) return;
    this.saving = true;
    const req$ = this.selected ? this.api.update(this.selected.id, payload) : this.api.create(payload);
    req$.subscribe({
      next: () => { this.saving = false; this.selected = null; this.reload(); this.cdr.markForCheck(); },
      error: (err) => { this.saving = false; this.error = toUserMessage(err); this.cdr.markForCheck(); }
    });
  }
  toggleSelect(id: number): void {
    this.selectedIds = this.selectedIds.includes(id)
      ? this.selectedIds.filter((x) => x !== id)
      : [...this.selectedIds, id];
  }

  removeSelected(ids: number[]): void {
    this.api.deleteMany(ids).subscribe({
      next: () => { this.selectedIds = []; this.reload(); },
      error: () => { this.error = 'Bulk delete failed'; this.cdr.markForCheck(); }
    });
  }

  remove(id: number): void {
    if (!confirmAction('Delete this product?')) return;
    this.api.delete(id).subscribe({
      next: () => this.reload(),
      error: () => { this.error = 'Delete failed'; this.cdr.markForCheck(); }
    });
  }
  ngOnDestroy(): void { this.destroy$.next(); this.destroy$.complete(); }
}
