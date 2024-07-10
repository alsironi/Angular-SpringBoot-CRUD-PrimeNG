import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { Product, ProductPayload } from '../../core/models/product.model';
import { createProductForm } from './product.form';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductFormComponent implements OnChanges {
  @Input() product: Product | null = null;
  @Output() save = new EventEmitter<ProductPayload>();
  @Output() cancel = new EventEmitter<void>();
  submitting = false;
  form = createProductForm();

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['product'] && this.product) {
      this.form.patchValue(this.product);
    }
  }

  submit(): void {
    if (this.submitting) return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting = true;
    this.save.emit(this.form.getRawValue());
    this.submitting = false;
  }

  reset(): void {
    this.form.reset({
      name: '', description: '', price: 0, stock: 0, active: true, category: '', sku: ''
    });
  }
}

