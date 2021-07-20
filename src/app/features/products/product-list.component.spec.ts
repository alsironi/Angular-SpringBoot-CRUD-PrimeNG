import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';
import { LoggerService } from '../../core/services/logger.service';
import { ProductService } from '../../core/services/product.service';
import { EurPricePipe } from '../../shared/pipes/eur-price.pipe';
import { ProductFormComponent } from './product-form.component';
import { ProductListComponent } from './product-list.component';

describe('ProductListComponent search', () => {
  let component: ProductListComponent;
  let api: jasmine.SpyObj<ProductService>;

  beforeEach(async () => {
    api = jasmine.createSpyObj('ProductService', ['getAll', 'create', 'update', 'delete']);
    api.getAll.and.returnValue(of([]));
    await TestBed.configureTestingModule({
      declarations: [ProductListComponent, ProductFormComponent, EurPricePipe],
      imports: [FormsModule, RouterTestingModule],
      providers: [
        { provide: ProductService, useValue: api },
        { provide: LoggerService, useValue: { error: () => undefined, debug: () => undefined } }
      ]
    }).compileComponents();
    const fixture = TestBed.createComponent(ProductListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('debounces search input', fakeAsync(() => {
    api.getAll.calls.reset();
    component.onSearch('key');
    component.onSearch('keyb');
    tick(299);
    expect(api.getAll).not.toHaveBeenCalled();
    tick(1);
    expect(api.getAll).toHaveBeenCalledWith('keyb', null);
  }));
});
