const mongoose = require('mongoose');

const availabilitySchema = new mongoose.Schema({
  homestayId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Homestay',
    required: true,
    index: true,
  },
  date: {
    type: String,
    required: true,
  },
  isAvailable: {
    type: Boolean,
    default: false,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

availabilitySchema.index({ homestayId: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('Availability', availabilitySchema);
