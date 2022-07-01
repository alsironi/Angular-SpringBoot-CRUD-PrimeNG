import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductFormComponent } from './product-form.component';

describe('ProductFormComponent', () => {
  let component: ProductFormComponent;
  let fixture: ComponentFixture<ProductFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [ProductFormComponent] }).compileComponents();
    fixture = TestBed.createComponent(ProductFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('requires a valid name', () => {
    component.form.patchValue({ name: 'A', price: 1, stock: 1, active: true, description: '', category: '', sku: '' });
    expect(component.form.invalid).toBeTrue();
  });
});
