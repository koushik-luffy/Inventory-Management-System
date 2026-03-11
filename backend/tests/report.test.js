const request = require('supertest');
const app = require('../app');
const db = require('../models');

beforeAll(async () => {
  await db.sequelize.sync({ force: true });
});

afterAll(async () => {
  await db.sequelize.close();
});

describe('Report API endpoints', () => {
  const apiKey = 'test-api-key';

  beforeAll(async () => {
    process.env.API_KEY = apiKey;
    
    // Create products
    const p1 = await request(app).post('/api/products').set('X-API-KEY', apiKey).send({ product_name: 'P1', quantity: 5, price: 10 });
    const p2 = await request(app).post('/api/products').set('X-API-KEY', apiKey).send({ product_name: 'P2', quantity: 20, price: 50 });

    // Create transaction
    await request(app).post('/api/transactions').set('X-API-KEY', apiKey).send({ product_id: p2.body.product_id, quantity_sold: 5 });
  });

  it('should generate accurate reports', async () => {
    const res = await request(app)
      .get('/api/reports')
      .set('X-API-KEY', apiKey);
      
    expect(res.statusCode).toEqual(200);
    // P1 value: 5 * 10 = 50. P2 value after tx: 15 * 50 = 750. Total = 800
    expect(res.body.total_inventory_value).toEqual(800);
    // P1 is low stock (5 < 10)
    expect(res.body.low_stock_alerts_count).toEqual(1);
    expect(res.body.total_sales_value).toEqual(250); // 5 * 50 = 250
    expect(res.body.total_transactions).toEqual(1);
  });
});
