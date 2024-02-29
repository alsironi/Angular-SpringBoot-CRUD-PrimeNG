import { Injectable } from '@angular/core';

interface Entry<T> {
  value: T;
  exp: number;
}

@Injectable({ providedIn: 'root' })
export class CacheService {
  private readonly store = new Map<string, Entry<unknown>>();

  get<T>(key: string): T | null {
    const entry = this.store.get(key);
    if (!entry) return null;
    if (Date.now() > entry.exp) {
      this.store.delete(key);
      return null;
    }
    return entry.value as T;
  }

  set<T>(key: string, value: T, ttlMs = 30_000): void {
    this.store.set(key, { value, exp: Date.now() + ttlMs });
  }

  invalidatePrefix(prefix: string): void {
    [...this.store.keys()].filter((key) => key.startsWith(prefix)).forEach((key) => this.store.delete(key));
  }
}
