import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../services/api.service';
import { Product } from '../models/app.models';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="products">
      <div class="header">
        <h2>Products Management</h2>
        <button class="btn btn-primary" (click)="toggleAddForm()">
          {{ showAddForm ? 'Cancel' : 'Add New Product' }}
        </button>
      </div>

      <div *ngIf="showAddForm" class="form-card">
        <h3>Add Product</h3>
        <form (ngSubmit)="onSubmitAdd()">
          <div class="form-group">
            <label>Name</label>
            <input name="name" [(ngModel)]="newProduct.product_name" required>
          </div>
          <div class="form-group row">
            <div>
              <label>Quantity</label>
              <input type="number" name="quantity" [(ngModel)]="newProduct.quantity" required min="0">
            </div>
            <div>
              <label>Price</label>
              <input type="number" name="price" [(ngModel)]="newProduct.price" required min="0.01" step="0.01">
            </div>
            <div>
              <label>Category</label>
              <input name="category" [(ngModel)]="newProduct.category">
            </div>
          </div>
          <button type="submit" class="btn btn-success">Save Product</button>
        </form>
      </div>

      <div *ngIf="loading" class="loading">Loading products...</div>
      
      <table class="table" *ngIf="!loading && products.length > 0">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let p of products">
            <td>{{ p.product_id }}</td>
            <td><strong>{{ p.product_name }}</strong></td>
            <td><span class="badge">{{ p.category || 'N/A' }}</span></td>
            <td>{{ p.price | currency }}</td>
            <td>
              <span [class.low-stock]="p.quantity < 10">{{ p.quantity }}</span>
            </td>
            <td>
              <button class="btn btn-sm btn-danger" (click)="deleteProduct(p.product_id!)">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
      
      <div *ngIf="!loading && products.length === 0" class="empty">
        No products found. Add one to get started!
      </div>
    </div>
  `,
  styles: [`
    .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
    h2 { color: #2c3e50; margin: 0; }
    .form-card { background: white; padding: 1.5rem; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); margin-bottom: 2rem; }
    .form-group { margin-bottom: 1rem; }
    .form-group label { display: block; margin-bottom: 0.5rem; color: #7f8c8d; font-weight: 500; }
    .form-group input { width: 100%; padding: 0.5rem; border: 1px solid #ccc; border-radius: 4px; }
    .row { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1rem; }
    .btn { padding: 0.6rem 1.2rem; border: none; border-radius: 4px; cursor: pointer; font-weight: bold; transition: opacity 0.2s; }
    .btn:hover { opacity: 0.8; }
    .btn-primary { background: #3498db; color: white; }
    .btn-success { background: #2ecc71; color: white; }
    .btn-danger { background: #e74c3c; color: white; }
    .btn-sm { padding: 0.3rem 0.6rem; font-size: 0.8rem; }
    .table { width: 100%; border-collapse: collapse; background: white; box-shadow: 0 4px 6px rgba(0,0,0,0.05); border-radius: 8px; overflow: hidden; }
    .table th, .table td { padding: 1rem; text-align: left; border-bottom: 1px solid #eee; }
    .table th { background: #f8f9fa; color: #2c3e50; text-transform: uppercase; font-size: 0.85rem; }
    .badge { background: #ecf0f1; padding: 0.2rem 0.5rem; border-radius: 12px; font-size: 0.8rem; color: #7f8c8d; }
    .low-stock { color: #e74c3c; font-weight: bold; }
    .empty { padding: 2rem; text-align: center; color: #7f8c8d; background: white; border-radius: 8px; }
  `]
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  loading = true;
  showAddForm = false;
  
  newProduct: Product = {
    product_name: '',
    quantity: 0,
    price: 0,
    category: ''
  };

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.loading = true;
    this.api.getProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }

  toggleAddForm() {
    this.showAddForm = !this.showAddForm;
  }

  onSubmitAdd() {
    this.api.createProduct(this.newProduct).subscribe({
      next: () => {
        this.loadProducts();
        this.showAddForm = false;
        this.newProduct = { product_name: '', quantity: 0, price: 0, category: '' }; // reset
      },
      error: (err) => console.error('Failed to create', err)
    });
  }

  deleteProduct(id: number) {
    if (confirm('Are you sure you want to delete this product?')) {
      this.api.deleteProduct(id).subscribe({
        next: () => this.loadProducts(),
        error: (err) => console.error('Delete failed', err)
      });
    }
  }
}
