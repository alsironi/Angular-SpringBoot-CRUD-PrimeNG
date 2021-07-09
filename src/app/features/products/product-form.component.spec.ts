import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { ProductFormComponent } from './product-form.component';

describe('ProductFormComponent', () => {
  let component: ProductFormComponent;
  let fixture: ComponentFixture<ProductFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductFormComponent],
      imports: [ReactiveFormsModule]
    }).compileComponents();
    fixture = TestBed.createComponent(ProductFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('requires a valid name', () => {
    component.form.patchValue({ name: 'A', price: 1, stock: 1, active: true, description: '', category: '', sku: '' });
    expect(component.form.invalid).toBeTrue();
  });

  it('emits payload when valid', () => {
    const spy = spyOn(component.save, 'emit');
    component.form.setValue({
      name: 'Monitor', description: '27 inch', price: 199, stock: 4, active: true, category: 'Displays', sku: 'MON-27'
    });
    component.submit();
    expect(spy).toHaveBeenCalled();
  });
});
