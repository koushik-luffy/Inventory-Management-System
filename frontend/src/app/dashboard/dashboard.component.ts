import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../services/api.service';
import { Report } from '../models/app.models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="dashboard">
      <h2>Dashboard</h2>
      
      <div *ngIf="loading" class="loading">Loading reports...</div>
      
      <div *ngIf="error" class="error">{{ error }}</div>

      <div *ngIf="report && !loading" class="stats-grid">
        <div class="stat-card">
          <h3>Total Products</h3>
          <div class="value">{{ report.total_products_count }}</div>
        </div>
        <div class="stat-card">
          <h3>Inventory Value</h3>
          <div class="value">{{ report.total_inventory_value | currency }}</div>
        </div>
        <div class="stat-card">
          <h3>Total Sales</h3>
          <div class="value">{{ report.total_sales_value | currency }}</div>
        </div>
        <div class="stat-card">
          <h3>Total Transactions</h3>
          <div class="value">{{ report.total_transactions }}</div>
        </div>
      </div>

      <div *ngIf="report?.low_stock_alerts?.length" class="alerts">
        <h3>Low Stock Alerts ({{ report!.low_stock_alerts_count }})</h3>
        <ul>
          <li *ngFor="let item of report!.low_stock_alerts">
            <span class="bad">Warning:</span> {{ item.product_name }} has only {{ item.quantity }} left.
          </li>
        </ul>
      </div>
    </div>
  `,
  styles: [`
    .dashboard { padding: 1rem 0; }
    h2 { color: #2c3e50; margin-bottom: 2rem; }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1.5rem;
      margin-bottom: 2rem;
    }
    .stat-card {
      background: white;
      padding: 1.5rem;
      border-radius: 8px;
      box-shadow: 0 4px 6px rgba(0,0,0,0.05);
      text-align: center;
      transition: transform 0.2s;
    }
    .stat-card:hover { transform: translateY(-5px); }
    .stat-card h3 { color: #7f8c8d; font-size: 1rem; margin-top: 0; }
    .stat-card .value { font-size: 2rem; font-weight: bold; color: #2980b9; }
    .alerts {
      background: #fff3f3;
      border-left: 4px solid #e74c3c;
      padding: 1rem 1.5rem;
      border-radius: 4px;
    }
    .alerts h3 { color: #c0392b; margin-top: 0; }
    .alerts ul { margin: 0; padding-left: 1.5rem; }
    .alerts li { margin-bottom: 0.5rem; }
    .bad { font-weight: bold; color: #c0392b; }
    .loading { color: #3498db; }
    .error { color: #e74c3c; }
  `]
})
export class DashboardComponent implements OnInit {
  report: Report | null = null;
  loading = true;
  error = '';

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.api.getReports().subscribe({
      next: (data) => {
        this.report = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load report data.';
        this.loading = false;
        console.error(err);
      }
    });
  }
}
