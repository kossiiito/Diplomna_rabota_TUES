const { assert } = require('chai');
const mongoose = require('mongoose');
const User = require('../models/Users');

describe('User Model', () => {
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
    await User.deleteMany({});
  });

  it('should require email and password', async () => {
    const user = new User();
    try {
      await user.validate();
    } catch (err) {
      assert.property(err.errors, 'email');
      assert.property(err.errors, 'password');
    }
  });

  it('should enforce unique email', async () => {
    await User.create({ email: 'test@example.com', password: 'pass123' });
    try {
      await User.create({ email: 'test@example.com', password: 'pass456' });
    } catch (err) {
      assert.include(err.message, 'duplicate key error');
    }
  });
});
