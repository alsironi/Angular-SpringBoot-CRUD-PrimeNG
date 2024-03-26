import { effect } from '@angular/core';
import { loadingSignal, productCount, querySignal } from './product.state';

export function registerProductTelemetry(log: (line: string) => void): void {
  effect(() => {
    log(`q=${querySignal()} count=${productCount()} loading=${loadingSignal()}`);
  });
}
