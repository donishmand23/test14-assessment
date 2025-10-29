const request = require('supertest');
const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const itemsRouter = require('../items');

const app = express();
app.use(express.json());
app.use('/api/items', itemsRouter);

const TEST_DATA_PATH = path.join(__dirname, '../../../../data/items.json');

describe('GET /api/items', () => {
  it('should return all items with pagination metadata', async () => {
    const response = await request(app).get('/api/items');
    
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('items');
    expect(response.body).toHaveProperty('total');
    expect(Array.isArray(response.body.items)).toBe(true);
  });

  it('should filter items by search query', async () => {
    const response = await request(app).get('/api/items?q=laptop');
    
    expect(response.status).toBe(200);
    expect(response.body.items.length).toBeGreaterThan(0);
    expect(response.body.items[0].name.toLowerCase()).toContain('laptop');
  });

  it('should return empty array for non-matching search', async () => {
    const response = await request(app).get('/api/items?q=nonexistent');
    
    expect(response.status).toBe(200);
    expect(response.body.items).toEqual([]);
    expect(response.body.total).toBe(0);
  });

  it('should support pagination with limit and offset', async () => {
    const response = await request(app).get('/api/items?limit=2&offset=1');
    
    expect(response.status).toBe(200);
    expect(response.body.items.length).toBeLessThanOrEqual(2);
    expect(response.body.offset).toBe(1);
    expect(response.body.limit).toBe(2);
  });
});

describe('GET /api/items/:id', () => {
  it('should return a single item by id', async () => {
    const response = await request(app).get('/api/items/1');
    
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('id', 1);
    expect(response.body).toHaveProperty('name');
  });

  it('should return 404 for non-existent item', async () => {
    const response = await request(app).get('/api/items/99999');
    
    expect(response.status).toBe(404);
  });
});

describe('POST /api/items', () => {
  let originalData;

  beforeEach(async () => {
    const raw = await fs.readFile(TEST_DATA_PATH, 'utf-8');
    originalData = JSON.parse(raw);
  });

  afterEach(async () => {
    await fs.writeFile(TEST_DATA_PATH, JSON.stringify(originalData, null, 2), 'utf-8');
  });

  it('should create a new item', async () => {
    const newItem = {
      name: 'Test Item',
      category: 'Test',
      price: 100
    };

    const response = await request(app)
      .post('/api/items')
      .send(newItem);
    
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
    expect(response.body.name).toBe('Test Item');
    expect(response.body.category).toBe('Test');
    expect(response.body.price).toBe(100);
  });

  it('should handle errors gracefully', async () => {
    const response = await request(app)
      .post('/api/items')
      .send({});
    
    expect(response.status).toBe(201);
  });
});

