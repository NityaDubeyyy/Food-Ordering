import mongoose from 'mongoose';

const MenuItemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  price: {
    type: Number,
    required: true,
  },
  rating: {
    type: Number,
    default: 5,
  },
  image: {
    type: String,
  },
});

const OutletSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true,
  },
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  image: {
    type: String,
  },
  menu: [MenuItemSchema],
  maxCapacity: {
    type: Number,
    default: 50,
  },
  occupancy: {
    type: Number,
    default: 0,
  },
  status: {
    type: String,
    enum: ['Quiet', 'Moderate', 'Busy', 'Crowded'],
    default: 'Quiet',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Automatically calculate status based on occupancy and maxCapacity before saving
OutletSchema.pre('save', function (next) {
  const ratio = this.occupancy / this.maxCapacity;
  if (ratio < 0.3) {
    this.status = 'Quiet';
  } else if (ratio < 0.6) {
    this.status = 'Moderate';
  } else if (ratio < 0.85) {
    this.status = 'Busy';
  } else {
    this.status = 'Crowded';
  }
  next();
});

const Outlet = mongoose.model('Outlet', OutletSchema);
export default Outlet;
