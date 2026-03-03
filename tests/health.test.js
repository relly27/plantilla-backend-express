import request from 'supertest';
import app from '../src/app.js';
import { config } from '../src/config/index.js';

describe('Health API', () => {
  it('should return 200 and UP status', async () => {
    const res = await request(app)
      .get(`${config.apiPrefix}/health`)
      .send();

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.status).toBe('UP');
  });

  it('should return 200 for root endpoint', async () => {
    const res = await request(app)
      .get('/')
      .send();

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('Welcome to the API');
  });

  it('should return 404 for unknown routes', async () => {
    const res = await request(app)
      .get('/unknown-route')
      .send();

    expect(res.statusCode).toBe(404);
  });
});
