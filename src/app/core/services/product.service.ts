import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, forkJoin, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { toDtoPayload, toProduct } from '../mappers/product.mapper';
import { ProductDto } from '../models/product.dto';
import { Product, ProductPayload } from '../models/product.model';
import { Page, PageRequest } from '../../shared/models/page.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiBaseUrl}/products`;

  getAll(search?: string, active?: boolean | null): Observable<Product[]> {
    let params = new HttpParams();
    if (search?.trim()) params = params.set('q', search.trim());
    if (active === true || active === false) params = params.set('active', String(active));
    return this.http.get<ProductDto[]>(this.url, { params }).pipe(map((items) => items.map(toProduct)));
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
    return this.http.post<ProductDto>(this.url, toDtoPayload(payload)).pipe(map(toProduct));
  }

  update(id: number, payload: ProductPayload): Observable<Product> {
    return this.http.put<ProductDto>(`${this.url}/${id}`, toDtoPayload(payload)).pipe(map(toProduct));
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }

  deleteMany(ids: number[]): Observable<void[]> {
    return forkJoin(ids.map((id) => this.delete(id)));
  }
}
