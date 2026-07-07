import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, forkJoin, map, of, tap } from 'rxjs';
import { CacheService } from './cache.service';
import { environment } from '../../../environments/environment';
import { toDtoPayload, toProduct } from '../mappers/product.mapper';
import { ProductDto } from '../models/product.dto';
import { Product, ProductPayload } from '../models/product.model';
import { Page, PageRequest } from '../../shared/models/page.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly http = inject(HttpClient);
  private readonly cache = inject(CacheService);
  private readonly url = `${environment.apiBaseUrl}/products`;

  getAll(search?: string, active?: boolean | null): Observable<Product[]> {
    const key = `products:${search?.trim() ?? ''}:${active}`;
    const hit = this.cache.get<Product[]>(key);
    if (hit) return of(hit);
    let params = new HttpParams();
    if (search?.trim()) params = params.set('q', search.trim());
    if (active === true || active === false) params = params.set('active', String(active));
    return this.http.get<ProductDto[]>(this.url, { params }).pipe(
      map((items) => items.map(toProduct)),
      tap((items) => this.cache.set(key, items))
    );
  }

  getPage(req: PageRequest, search?: string): Observable<Page<Product>> {
    let params = new HttpParams().set('page', String(req.page)).set('size', String(req.size));
    if (req.sort) params = params.set('sort', req.sort);
    if (search?.trim()) params = params.set('q', search.trim());
    return this.http.get<Page<ProductDto>>(this.url, { params }).pipe(
      map((page) => ({ ...page, content: page.content.map(toProduct) }))
    );
  }

  getById(id: number): Observable<Product> {
    return this.http.get<ProductDto>(`${this.url}/${id}`).pipe(map(toProduct));
  }

  create(payload: ProductPayload): Observable<Product> {
    return this.http.post<ProductDto>(this.url, toDtoPayload(payload)).pipe(
      map(toProduct),
      tap(() => this.cache.invalidatePrefix('products:'))
    );
  }

  update(id: number, payload: ProductPayload): Observable<Product> {
    return this.http.put<ProductDto>(`${this.url}/${id}`, toDtoPayload(payload)).pipe(
      map(toProduct),
      tap(() => this.cache.invalidatePrefix('products:'))
    );
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`).pipe(
      tap(() => this.cache.invalidatePrefix('products:'))
    );
  }

  deleteMany(ids: number[]): Observable<void[]> {
    return forkJoin(ids.map((id) => this.delete(id)));
  }

  healthCheck(): Observable<string> {
    return this.http.get(`${this.url}/health`, { responseType: 'text' });
  }

  softDelete(id: number): Observable<Product> {
    return this.http.post<ProductDto>(`${this.url}/${id}/soft-delete`, {}).pipe(
      map(toProduct),
      tap(() => this.cache.invalidatePrefix('products:'))
    );
  }
}


