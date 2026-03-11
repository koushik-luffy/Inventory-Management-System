export interface Product {
  product_id?: number;
  product_name: string;
  quantity: number;
  price: number;
  category?: string;
  created_at?: string;
  updated_at?: string;
}

export interface Transaction {
  transaction_id?: number;
  product_id: number;
  quantity_sold: number;
  total_price?: number;
  timestamp?: string;
}

export interface Report {
  total_inventory_value: number;
  total_products_count: number;
  low_stock_alerts_count: number;
  low_stock_alerts: Product[];
  total_sales_value: number;
  total_transactions: number;
}
