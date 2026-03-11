const request = require('supertest');
const app = require('../app');
const db = require('../models');

beforeAll(async () => {
  await db.sequelize.sync({ force: true });
});

afterAll(async () => {
  await db.sequelize.close();
});

describe('Product API endpoints', () => {
  let productId;
  const apiKey = 'test-api-key'; // Assuming API_KEY is set to this in env for test, or default

  beforeEach(() => {
    process.env.API_KEY = apiKey;
  });

  it('should reject requests without an API key', async () => {
    const res = await request(app).get('/api/products');
    expect(res.statusCode).toEqual(401);
  });

  it('should create a new product', async () => {
    const res = await request(app)
      .post('/api/products')
      .set('X-API-KEY', apiKey)
      .send({
        product_name: 'Test Product',
        quantity: 100,
        price: 9.99,
        category: 'Testing'
      });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('product_name', 'Test Product');
    productId = res.body.product_id;
  });

  it('should retrieve all products', async () => {
    const res = await request(app)
      .get('/api/products')
      .set('X-API-KEY', apiKey);
    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBeTruthy();
    expect(res.body.length).toBeGreaterThan(0);
  });

  it('should retrieve a single product', async () => {
    const res = await request(app)
      .get(`/api/products/${productId}`)
      .set('X-API-KEY', apiKey);
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('product_id', productId);
  });

  it('should update a product', async () => {
    const res = await request(app)
      .put(`/api/products/${productId}`)
      .set('X-API-KEY', apiKey)
      .send({
        quantity: 150
      });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('quantity', 150);
  });

  // Transaction tests logically fit next
});
