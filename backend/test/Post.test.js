const { expect } = require('chai');
const mongoose = require('mongoose');
const Post = require('../models/Post');

describe('Post Model', () => {
  before(async () => {
    await mongoose.connect(process.env.MONGO_URI);
  });

  after(async () => {
    await mongoose.connection.close();
  });

  beforeEach(async () => {
    await Post.deleteMany({});
  });

  it('should require description and user', async () => {
    const post = new Post({});
    
    try {
      await post.validate();
    } catch (err) {
      expect(err.errors.description).to.exist;
      expect(err.errors.user).to.exist;
    }
  });

  it('should save valid post', async () => {
    const validPost = new Post({
      description: 'Test post description',
      user: new mongoose.Types.ObjectId()
    });

    const savedPost = await validPost.save();
    expect(savedPost._id).to.exist;
    expect(savedPost.createdAt).to.exist;
    expect(savedPost.updatedAt).to.exist;
  });

  it('should handle image buffer', async () => {
    const postWithImage = new Post({
      description: 'Post with image',
      user: new mongoose.Types.ObjectId(),
      image: Buffer.from('test image data')
    });

    const savedPost = await postWithImage.save();
    expect(savedPost.image).to.be.instanceOf(Buffer);
  });
});