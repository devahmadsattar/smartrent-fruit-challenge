const request = require('supertest');
const express = require('express');
const createDatabase = require('../db');
const fruitRoutes = require('../routes/fruit.routes');

let app;
let db;

beforeAll(() => {
  db = createDatabase(':memory:');
  app = express();
  app.use('/fruit', fruitRoutes(db));
});

afterAll(() => {
  db.close();
});

describe('GET /fruit', () => {
  test('returns all fruits', async () => {
    const res = await request(app).get('/fruit');
    expect(res.status).toBe(200);
    expect(res.body.length).toBe(15);
    expect(res.body[0]).toHaveProperty('name');
    expect(res.body[0]).toHaveProperty('color');
    expect(res.body[0]).toHaveProperty('in_season');
  });

  test('filters by color', async () => {
    const res = await request(app).get('/fruit?color=red');
    expect(res.status).toBe(200);
    res.body.forEach((fruit) => {
      expect(fruit.color.toLowerCase()).toBe('red');
    });
    expect(res.body.length).toBe(3);
  });

  test('filters by color (case-insensitive)', async () => {
    const res = await request(app).get('/fruit?color=RED');
    expect(res.status).toBe(200);
    expect(res.body.length).toBe(3);
  });

  test('filters by in_season=true', async () => {
    const res = await request(app).get('/fruit?in_season=true');
    expect(res.status).toBe(200);
    res.body.forEach((fruit) => {
      expect(fruit.in_season).toBe(true);
    });
  });

  test('filters by in_season=false', async () => {
    const res = await request(app).get('/fruit?in_season=false');
    expect(res.status).toBe(200);
    res.body.forEach((fruit) => {
      expect(fruit.in_season).toBe(false);
    });
  });

  test('filters by partial name search', async () => {
    const res = await request(app).get('/fruit?name=app');
    expect(res.status).toBe(200);
    const names = res.body.map((f) => f.name.toLowerCase());
    expect(names).toContain('apple');
    expect(names).toContain('pineapple');
    expect(res.body.length).toBe(2);
  });

  test('partial name search is case-insensitive', async () => {
    const res = await request(app).get('/fruit?name=APP');
    expect(res.status).toBe(200);
    expect(res.body.length).toBe(2);
  });

  test('combines multiple filters', async () => {
    const res = await request(app).get('/fruit?color=red&in_season=true');
    expect(res.status).toBe(200);
    res.body.forEach((fruit) => {
      expect(fruit.color.toLowerCase()).toBe('red');
      expect(fruit.in_season).toBe(true);
    });
  });

  test('returns empty array for no matches', async () => {
    const res = await request(app).get('/fruit?color=pink');
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  test('combines all three filters', async () => {
    const res = await request(app).get('/fruit?color=red&in_season=true&name=che');
    expect(res.status).toBe(200);
    expect(res.body.length).toBe(1);
    expect(res.body[0].name).toBe('Cherry');
  });
});
