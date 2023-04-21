import { computed, signal } from '@angular/core';
import { Product } from '../../core/models/product.model';

export const productsSignal = signal<Product[]>([]);
export const loadingSignal = signal(false);
export const errorSignal = signal('');
export const querySignal = signal('');
export const visibleProducts = computed(() => productsSignal().filter((p) => !p.deletedAt));
export const productCount = computed(() => visibleProducts().length);
export const activeCount = computed(() => productsSignal().filter((p) => p.active).length);
