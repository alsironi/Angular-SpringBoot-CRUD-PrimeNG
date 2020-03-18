import { Component, OnInit } from '@angular/core';
import { Product } from '../../core/models/product.model';
import { ProductService } from '../../core/services/product.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  loading = false;
  error = '';

  constructor(private readonly api: ProductService) {}

  ngOnInit(): void {
    this.reload();
  }

  reload(): void {
    this.loading = true;
    this.error = '';
    this.api.getAll().subscribe({
      next: (items) => {
        this.products = items;
        this.loading = false;
      },
      error: () => {
        this.error = 'Unable to load products from Spring Boot API';
        this.loading = false;
      }
    });
  }

  remove(id: number): void {
    this.api.delete(id).subscribe({
      next: () => this.reload(),
      error: () => (this.error = 'Delete failed')
    });
  }
}
