const request = require('supertest');
const app = require('../server');

describe('API smoke tests', () => {
  it('GET /health responds with ok', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  it('GET /api/quizzes returns 200 and an array', async () => {
    const res = await request(app).get('/api/quizzes');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('can register and login a user', async () => {
    const email = `test_${Date.now()}@example.com`;
    const password = 'password123';
    const name = 'Test User';

    const reg = await request(app).post('/api/auth/register').send({ name, email, password });
    expect(reg.statusCode).toBe(200);
    expect(reg.body.token).toBeTruthy();

    const login = await request(app).post('/api/auth/login').send({ email, password });
    expect(login.statusCode).toBe(200);
    expect(login.body.token).toBeTruthy();
  });
});
