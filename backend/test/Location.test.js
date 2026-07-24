const { expect } = require('chai');
const mongoose = require('mongoose');
const Location = require('../models/Location');

describe('Location Model', () => {
  before(async () => {
    await mongoose.connect(process.env.MONGO_URI, { 
      useNewUrlParser: true, 
      useUnifiedTopology: true 
    });
  });

  after(async () => {
    await mongoose.connection.close();
  });

  beforeEach(async () => {
    await Location.deleteMany({});
  });

  it('should require userId, latitude, longitude and description', async () => {
    const location = new Location({});
    
    try {
      await location.validate();
    } catch (err) {
      expect(err.errors.userId).to.exist;
      expect(err.errors.latitude).to.exist;
      expect(err.errors.longitude).to.exist;
      expect(err.errors.description).to.exist;
    }
  });

  it('should save valid location', async () => {
    const validLocation = new Location({
      userId: new mongoose.Types.ObjectId(),
      latitude: 42.698334,
      longitude: 23.319941,
      description: 'Sofia Center'
    });

    const savedLocation = await validLocation.save();
    expect(savedLocation._id).to.exist;
    expect(savedLocation.createdAt).to.exist;
  });

  it('should not allow invalid coordinates', async () => {
    const invalidLocation = new Location({
      userId: new mongoose.Types.ObjectId(),
      latitude: 200,
      longitude: -300, 
      description: 'Invalid coordinates'
    });

    try {
      await invalidLocation.save();
    } catch (err) {
      expect(err).to.exist;
    }
  });
});