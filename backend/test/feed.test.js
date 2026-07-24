const request = require('supertest');
const { assert } = require('chai');
const app = require('../app');
const Post = require('../models/Post');
const User = require('../models/Users');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');


describe('Feed Routes', () => {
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
    await Post.deleteMany({});
    await User.deleteMany({});

    user = await User.create({ email: 'test@example.com', password: 'pass123' });
    token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'test_secret');
  });

  it('GET /feed - should fetch all posts', async () => {
    await Post.create({ description: 'Test post', user: user._id });

    const res = await request(app)
      .get('/api/feed');

    assert.equal(res.status, 200);
    assert.isArray(res.body.posts);
  });

  it('POST /feed - should create a post with valid auth', async () => {
    const res = await request(app)
      .post('/api/feed')
      .set('Authorization', `Bearer ${token}`)
      .send({ description: 'Test post', image: 'base64_image' });

    assert.equal(res.status, 201);
    assert.equal(res.body.message, 'Post created successfully');
  });

  it('POST /feed - should fail when only image is provided', async () => {
    const res = await request(app)
      .post('/api/feed')
      .set('Authorization', `Bearer ${token}`)
      .send({ image: 'base64_image' });

    assert.equal(res.status, 400);
    assert.equal(res.body.error, 'Image and description are required');
  });

  it('POST /feed - should fail when only description is provided', async () => {
    const res = await request(app)
      .post('/api/feed')
      .set('Authorization', `Bearer ${token}`)
      .send({ description: 'Only description' });

    assert.equal(res.status, 400);
    assert.equal(res.body.error, 'Image and description are required');
  });

  it('POST /feed - should fail when neither image nor description is provided', async () => {
    const res = await request(app)
      .post('/api/feed')
      .set('Authorization', `Bearer ${token}`)
      .send({});

    assert.equal(res.status, 400);
    assert.equal(res.body.error, 'Image and description are required');
  });

  it('POST /feed - should fail without JWT token', async () => {
    const res = await request(app)
      .post('/api/feed')
      .send({ description: 'Test post', image: 'base64_image' });

    assert.equal(res.status, 401);
    assert.equal(res.body.error, 'Access Denied');
  });
});
