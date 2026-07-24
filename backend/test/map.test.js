const request = require('supertest');
const { assert } = require('chai');
const app = require('../app');
const Location = require('../models/Location');
const User = require('../models/Users');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');

describe('Map Routes', () => {
  let token, user;

  before(async () => {
    await mongoose.connect('mongodb://localhost:27017/testdb', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
  });

  after(async () => {
    await mongoose.connection.close();
  });

  beforeEach(async () => {
    await Location.deleteMany({});
    await User.deleteMany({});

    user = await User.create({ email: 'test@example.com', password: 'pass123' });
    token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'test_secret');
  });

  it('POST /add-location - should add location with valid data', async () => {
    const res = await request(app)
      .post('/api/map/add-location')
      .set('Authorization', `Bearer ${token}`)
      .send({ latitude: 42.123, longitude: 23.456, description: 'Test location' });

    assert.equal(res.status, 201);
    assert.exists(res.body.location);
  });
});
