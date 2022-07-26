import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, forkJoin } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Product, ProductPayload } from '../models/product.model';
import { Page, PageRequest } from '../../shared/models/page.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly url = `${environment.apiBaseUrl}/products`;

  constructor(private readonly http: HttpClient) {}

  getAll(search?: string, active?: boolean | null): Observable<Product[]> {
    let params = new HttpParams();
    if (search?.trim()) params = params.set('q', search.trim());
    if (active === true || active === false) params = params.set('active', String(active));
    return this.http.get<Product[]>(this.url, { params });
  }

  getById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.url}/${id}`);
  }

  create(payload: ProductPayload): Observable<Product> {
    return this.http.post<Product>(this.url, payload);
  }

  update(id: number, payload: ProductPayload): Observable<Product> {
    return this.http.put<Product>(`${this.url}/${id}`, payload);
  }

  getPage(req: PageRequest, search?: string): Observable<Page<Product>> {
    let params = new HttpParams()
      .set('page', String(req.page))
      .set('size', String(req.size));
    if (req.sort) params = params.set('sort', req.sort);
    if (search?.trim()) params = params.set('q', search.trim());
    return this.http.get<Page<Product>>(this.url, { params });
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }

  deleteMany(ids: number[]): Observable<void[]> {
    return forkJoin(ids.map((id) => this.delete(id)));
  }
}

