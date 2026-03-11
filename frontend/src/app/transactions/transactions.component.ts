import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../services/api.service';
import { Product } from '../models/app.models';

@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="transactions">
      <h2>Point of Sale / Sell Product</h2>
      
      <div class="pos-container">
        <div class="product-selection">
          <h3>Select Product</h3>
          <div *ngIf="loading" class="loading">Loading catalog...</div>
          <div class="grid">
            <div class="card" *ngFor="let p of products" (click)="selectProduct(p)" [class.selected]="selectedProduct?.product_id === p.product_id" [class.disabled]="p.quantity <= 0">
              <h4>{{ p.product_name }}</h4>
              <div class="price">{{ p.price | currency }}</div>
              <div class="stock" [class.low]="p.quantity < 10">Stock: {{ p.quantity }}</div>
            </div>
          </div>
        </div>

        <div class="checkout-panel">
          <h3>Checkout</h3>
          <div *ngIf="!selectedProduct" class="empty-state">
            Select a product from the left to begin.
          </div>
          
          <div *ngIf="selectedProduct" class="checkout-form">
            <div class="selected-info">
              <h4>{{ selectedProduct.product_name }}</h4>
              <p>Price per unit: {{ selectedProduct.price | currency }}</p>
            </div>
            
            <div class="form-group">
              <label>Quantity to Sell</label>
              <input type="number" [(ngModel)]="quantity" min="1" [max]="selectedProduct.quantity">
            </div>
            
            <div class="total">
              Total: {{ (selectedProduct.price * quantity) | currency }}
            </div>
            
            <button class="btn btn-success checkout-btn" (click)="processTransaction()" [disabled]="quantity < 1 || quantity > selectedProduct.quantity || processing">
              {{ processing ? 'Processing...' : 'Complete Sale' }}
            </button>
            <div *ngIf="error" class="error-msg">{{ error }}</div>
            <div *ngIf="successMsg" class="success-msg">{{ successMsg }}</div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    h2 { color: #2c3e50; margin-bottom: 1.5rem; }
    .pos-container { display: grid; grid-template-columns: 2fr 1fr; gap: 2rem; }
    @media (max-width: 768px) {
      .pos-container { grid-template-columns: 1fr; }
    }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 1rem; }
    .card { background: white; padding: 1.5rem; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); cursor: pointer; transition: all 0.2s; border: 2px solid transparent; }
    .card:hover { transform: translateY(-3px); box-shadow: 0 6px 12px rgba(0,0,0,0.1); }
    .card.selected { border-color: #3498db; background: #ebf5fb; }
    .card.disabled { opacity: 0.5; cursor: not-allowed; }
    .card h4 { margin: 0 0 0.5rem 0; color: #2c3e50; }
    .price { font-size: 1.25rem; font-weight: bold; color: #27ae60; margin-bottom: 0.5rem; }
    .stock { font-size: 0.85rem; color: #7f8c8d; }
    .stock.low { color: #e74c3c; font-weight: bold; }
    
    .checkout-panel { background: white; padding: 1.5rem; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); align-self: start; }
    .empty-state { color: #7f8c8d; text-align: center; padding: 2rem 0; font-style: italic; }
    .selected-info { border-bottom: 1px solid #eee; padding-bottom: 1rem; margin-bottom: 1rem; }
    .selected-info h4 { margin: 0 0 0.5rem 0; font-size: 1.2rem; }
    .form-group margin-bottom: 1rem; }
    .form-group label { display: block; margin-bottom: 0.5rem; color: #7f8c8d; font-weight: 500; }
    .form-group input { width: 100%; padding: 0.5rem; border: 1px solid #ccc; border-radius: 4px; font-size: 1.1rem; }
    .total { font-size: 1.5rem; font-weight: bold; padding: 1rem 0; border-top: 1px solid #eee; margin-top: 1rem; text-align: right; }
    .checkout-btn { width: 100%; padding: 1rem; font-size: 1.1rem; }
    .error-msg { color: #e74c3c; margin-top: 1rem; text-align: center; }
    .success-msg { color: #27ae60; margin-top: 1rem; text-align: center; font-weight: bold; }
    
    .btn { padding: 0.6rem 1.2rem; border: none; border-radius: 4px; cursor: pointer; font-weight: bold; }
    .btn:disabled { opacity: 0.5; cursor: not-allowed; }
    .btn-success { background: #2ecc71; color: white; }
  `]
})
export class TransactionsComponent implements OnInit {
  products: Product[] = [];
  loading = true;
  
  selectedProduct: Product | null = null;
  quantity: number = 1;
  
  processing = false;
  error = '';
  successMsg = '';

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.loadCatalog();
  }

  loadCatalog() {
    this.loading = true;
    this.api.getProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
        
        // Update selected product if it exists to refresh stock
        if (this.selectedProduct) {
          const updated = this.products.find(p => p.product_id === this.selectedProduct!.product_id);
          this.selectedProduct = updated || null;
          if (this.selectedProduct && this.quantity > this.selectedProduct.quantity) {
            this.quantity = this.selectedProduct.quantity;
          }
        }
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }

  selectProduct(p: Product) {
    if (p.quantity <= 0) return;
    this.selectedProduct = p;
    this.quantity = 1;
    this.error = '';
    this.successMsg = '';
  }

  processTransaction() {
    if (!this.selectedProduct) return;
    
    this.processing = true;
    this.error = '';
    this.successMsg = '';

    this.api.recordTransaction({
      product_id: this.selectedProduct.product_id!,
      quantity_sold: this.quantity
    }).subscribe({
      next: () => {
        this.processing = false;
        this.successMsg = 'Sale completed successfully!';
        this.loadCatalog(); // refresh stock
        setTimeout(() => this.successMsg = '', 3000);
      },
      error: (err) => {
        this.processing = false;
        this.error = err.error?.error || 'Failed to process transaction';
      }
    });
  }
}
