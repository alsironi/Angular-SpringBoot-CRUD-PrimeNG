import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '../../../environments/environment';
import { ProductService } from './product.service';

describe('ProductService', () => {
  let service: ProductService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [HttpClientTestingModule] });
    service = TestBed.inject(ProductService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('lists products', () => {
    service.getAll().subscribe((items) => expect(items.length).toBe(1));
    const req = http.expectOne(`${environment.apiBaseUrl}/products`);
    expect(req.request.method).toBe('GET');
    req.flush([{ id: 1, name: 'Desk', description: '', price: 120, stock: 3, active: true }]);
  });

  it('creates a product', () => {
    const payload = { name: 'Chair', description: '', price: 40, stock: 10, active: true };
    service.create(payload).subscribe((p) => expect(p.id).toBe(2));
    const req = http.expectOne(`${environment.apiBaseUrl}/products`);
    expect(req.request.method).toBe('POST');
    req.flush({ id: 2, ...payload });
  });

  it('deletes a product', () => {
    service.delete(1).subscribe();
    const req = http.expectOne(`${environment.apiBaseUrl}/products/1`);
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });
})
  it('checks API health', () => {
    service.healthCheck().subscribe((body) => expect(body).toBe('OK'));
    const req = http.expectOne(`${environment.apiBaseUrl}/products/health`);
    expect(req.request.method).toBe('GET');
    req.flush('OK');
  });
})
  it('soft-deletes a product', () => {
    service.softDelete(1).subscribe((p) => expect(p.id).toBe(1));
    const req = http.expectOne(`${environment.apiBaseUrl}/products/1/soft-delete`);
    expect(req.request.method).toBe('POST');
    req.flush({ id: 1, name: 'Desk', description: '', price: 120, stock: 3, active: false, deleted_at: '2025-01-01' });
  });
});
