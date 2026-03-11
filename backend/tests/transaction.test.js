const request = require('supertest');
const app = require('../app');
const db = require('../models');

beforeAll(async () => {
  await db.sequelize.sync({ force: true });
});

afterAll(async () => {
  await db.sequelize.close();
});

describe('Transaction API endpoints', () => {
  let productId;
  const apiKey = 'test-api-key';

  beforeAll(async () => {
    process.env.API_KEY = apiKey;
    
    // Create a product to transact on
    const res = await request(app)
      .post('/api/products')
      .set('X-API-KEY', apiKey)
      .send({
        product_name: 'Transaction Prod',
        quantity: 50,
        price: 20.00
      });
    productId = res.body.product_id;
  });

  it('should create a transaction when stock is sufficient', async () => {
    const res = await request(app)
      .post('/api/transactions')
      .set('X-API-KEY', apiKey)
      .send({
        product_id: productId,
        quantity_sold: 10
      });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('quantity_sold', 10);
    expect(res.body).toHaveProperty('total_price', 200);

    // Verify stock decrease
    const prodRes = await request(app)
      .get(`/api/products/${productId}`)
      .set('X-API-KEY', apiKey);
    expect(prodRes.body.quantity).toEqual(40);
  });

  it('should fail transaction when stock is insufficient', async () => {
    const res = await request(app)
      .post('/api/transactions')
      .set('X-API-KEY', apiKey)
      .send({
        product_id: productId,
        quantity_sold: 100 // only 40 left
      });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toHaveProperty('error', 'Insufficient stock');
  });
  
  it('should fail transaction for non-existent product', async () => {
    const res = await request(app)
      .post('/api/transactions')
      .set('X-API-KEY', apiKey)
      .send({
        product_id: 99999,
        quantity_sold: 1
      });
    expect(res.statusCode).toEqual(404);
  });
});
