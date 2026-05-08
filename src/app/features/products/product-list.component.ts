import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap, takeUntil } from 'rxjs/operators';
import { Product, ProductPayload } from '../../core/models/product.model';
import { LoggerService } from '../../core/services/logger.service';
import { PermissionService } from '../../core/services/permission.service';
import { asProduct } from '../../core/mappers/product.mapper';
import { NotificationService } from '../../core/services/notification.service';
import { ProductService } from '../../core/services/product.service';
import { EurPricePipe } from '../../shared/pipes/eur-price.pipe';
import { confirmAction } from '../../shared/utils/confirm.util';
import { downloadCsv, toCsv } from '../../shared/utils/csv.util';
import { toUserMessage } from '../../shared/utils/error-message.util';
import { withTransientRetry } from '../../shared/utils/retry.util';
import { toggleId } from '../../shared/utils/selection.util';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { DEFAULT_PAGE_SIZE, LOW_STOCK_THRESHOLD, PAGE_SIZE_OPTIONS } from './product.constants';
import { removeLocal } from './product-optimistic';
import { registerProductTelemetry } from './product.effects';
import { ProductStore } from './product.store';
import { BulkActionsComponent } from './bulk-actions.component';
import { ProductFormComponent } from './product-form.component';
import { ProductImportComponent } from './product-import.component';
import {
  errorSignal,
  loadingSignal,
  activeCount,
  productCount,
  productsSignal,
  querySignal,
  visibleProducts,
  categoryFilter,
  filteredByCategory
} from './product.state';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, EurPricePipe, ProductFormComponent, ProductImportComponent, BulkActionsComponent, TableModule, ButtonModule, InputTextModule],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductListComponent implements OnInit, OnDestroy {
  readonly products = filteredByCategory;
  readonly loading = loadingSignal;
  readonly error = errorSignal;
  readonly count = productCount;
  readonly active = activeCount;
  readonly searchTerm = computed(() => querySignal());
  saving = false;
  selected: Product | null = null;
  activeFilter: boolean | null = null;
  selectedIds: number[] = [];
  readonly lowStockThreshold = LOW_STOCK_THRESHOLD;
  readonly pageSize = DEFAULT_PAGE_SIZE;
  readonly pageSizeOptions = [...PAGE_SIZE_OPTIONS];

  private readonly search$ = new Subject<string>();
  private readonly destroy$ = new Subject<void>();

  constructor(
    private readonly api: ProductService,
    private readonly logger: LoggerService,
    private readonly notifications: NotificationService,
    private readonly store: ProductStore,
    readonly permissions: PermissionService
  ) {
    registerProductTelemetry((line) => this.logger.debug(line));
  }

  ngOnInit(): void {
    this.search$.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap((term) => {
        loadingSignal.set(true);
        errorSignal.set('');
        querySignal.set(term);
        return withTransientRetry(this.api.getAll(term, this.activeFilter));
      }),
      takeUntil(this.destroy$)
    ).subscribe({
      next: (items) => {
        const mapped = items.map(asProduct);
        this.store.setAll(mapped);
        loadingSignal.set(false);
        const visible = new Set(mapped.map((item) => item.id));
        this.selectedIds = this.selectedIds.filter((id) => visible.has(id));
        this.logger.debug('product.reload.ok', { count: mapped.length });
      },
      error: (err) => {
        errorSignal.set(toUserMessage(err));
        loadingSignal.set(false);
        this.logger.error('product.reload.failed');
      }
    });
    this.search$.next('');
  }

  trackById(_: number, p: Product): number { return p.id; }
  onSearch(term: string): void { this.search$.next(term); }
  onCategory(term: string): void { categoryFilter.set(term); }
  onActiveFilter(value: string): void {
    this.activeFilter = value === 'all' ? null : value === 'true';
    this.reload();
  }
  reload(): void { this.search$.next(querySignal()); }

  clearFilters(): void {
    this.activeFilter = null;
    categoryFilter.set('');
    this.onSearch('');
  }
  edit(product: Product): void { this.selected = product; }
  clearSelection(): void { this.selected = null; }
  exportCsv(): void { downloadCsv('products.csv', toCsv(this.products() as unknown as Record<string, unknown>[])); }
  toggleSelect(id: number): void {
    this.selectedIds = toggleId(this.selectedIds, id);
  }
  removeSelected(ids: number[]): void {
    this.api.deleteMany(ids).subscribe({
      next: () => { this.selectedIds = []; this.reload(); },
      error: (err) => errorSignal.set(toUserMessage(err))
    });
  }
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
    const editing = !!this.selected;
    const req$ = this.selected ? this.api.update(this.selected.id, payload) : this.api.create(payload);
    req$.subscribe({
      next: () => {
        this.saving = false;
        this.selected = null;
        this.notifications.success(editing ? 'Product updated' : 'Product created');
        this.reload();
      },
      error: (err) => {
        this.saving = false;
        errorSignal.set(toUserMessage(err));
        this.notifications.error(toUserMessage(err));
      }
    });
  }
  remove(id: number): void {
    if (!confirmAction('Delete this product?')) return;
    const previous = productsSignal();
    productsSignal.set(removeLocal(previous, id));
    this.api.softDelete(id).subscribe({
      next: () => {
        this.notifications.success('Product archived');
        this.reload();
      },
      error: () => {
        this.api.delete(id).subscribe({
          next: () => {
            this.notifications.success('Product deleted');
            this.reload();
          },
          error: (err) => {
            productsSignal.set(previous);
            errorSignal.set(toUserMessage(err));
            this.notifications.error(toUserMessage(err));
          }
        });
      }
    });
  }
  ngOnDestroy(): void { this.destroy$.next(); this.destroy$.complete(); }
}
