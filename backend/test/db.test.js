const mongoose = require('mongoose');
const { assert } = require('chai');
const connectDB = require('../config/db');

describe('MongoDB Connection', () => {
  beforeEach(async () => {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  });

  it('should connect to MongoDB with valid URI', async () => {
    const conn = await mongoose.createConnection('mongodb://localhost:27017/testdb  ').asPromise();
    assert.equal(conn.readyState, 1);
    await conn.close();
  });

  it('should throw error with invalid URI', async () => {
    try {
      const conn = await mongoose.createConnection('invalid_uri').asPromise();
      await conn.close();
      assert.fail('Expected connection to fail, but it succeeded');
    } catch (err) {
      assert.include(err.message, 'Invalid scheme');
    }
  });

  after(async () => {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  });
});
