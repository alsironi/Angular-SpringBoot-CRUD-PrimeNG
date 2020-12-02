import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of, throwError } from 'rxjs';
import { ProductService } from '../../core/services/product.service';
import { ProductDetailComponent } from './product-detail.component';

describe('ProductDetailComponent', () => {
  let component: ProductDetailComponent;
  let api: jasmine.SpyObj<ProductService>;

  beforeEach(async () => {
    api = jasmine.createSpyObj('ProductService', ['getById']);
    api.getById.and.returnValue(throwError(() => new Error('404')));
    await TestBed.configureTestingModule({
      declarations: [ProductDetailComponent],
      providers: [
        { provide: ProductService, useValue: api },
        { provide: ActivatedRoute, useValue: { snapshot: { paramMap: { get: () => '99' } } } }
      ]
    }).compileComponents();
    const fixture = TestBed.createComponent(ProductDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('sets error when product is missing', () => {
    expect(component.error).toContain('not found');
  });
});
