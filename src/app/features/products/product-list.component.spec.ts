import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';
import { ProductService } from '../../core/services/product.service';
import { EurPricePipe } from '../../shared/pipes/eur-price.pipe';
import { ProductListComponent } from './product-list.component';

describe('ProductListComponent', () => {
  let component: ProductListComponent;
  let api: jasmine.SpyObj<ProductService>;

  beforeEach(async () => {
    api = jasmine.createSpyObj('ProductService', ['getAll', 'create', 'delete']);
    api.getAll.and.returnValue(of([]));
    await TestBed.configureTestingModule({
      declarations: [ProductListComponent, EurPricePipe],
      imports: [FormsModule, RouterTestingModule],
      providers: [{ provide: ProductService, useValue: api }]
    }).compileComponents();
    const fixture = TestBed.createComponent(ProductListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('does not call create when name is blank', () => {
    component.draft.name = '  ';
    component.create();
    expect(api.create).not.toHaveBeenCalled();
    expect(component.error).toContain('Name');
  });
});
