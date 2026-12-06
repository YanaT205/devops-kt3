const request = require('supertest');
const app = require('./app');

describe('API Endpoints', () => {
    test('GET / returns KT3 App', async () => {
        const response = await request(app).get('/');
        expect(response.text).toBe('broken test');
    });

    test('GET /health returns status ok', async () => {
        const response = await request(app).get('/health');
        expect(response.body).toEqual({ status: 'ok' });
    });
});