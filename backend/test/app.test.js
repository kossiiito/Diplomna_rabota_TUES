const request = require('supertest');
const { assert } = require('chai');
const app = require('../app');

describe('Server Integration', () => {
  it('should return 404 for unknown routes', async () => {
    const res = await request(app).get('/non-existent-route');
    assert.equal(res.status, 404);
  });
});


