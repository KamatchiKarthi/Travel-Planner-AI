const mongoose = require('mongoose');

const TripSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true },
    destination: { type: String, required: [true, 'Destination is required'] },
    startDate: { type: Date, required: [true, 'Start data is required'] },
    endDate: { type: Date, required: [true, 'end date is required'] },
    budget: {
      type: Number,
      required: [true, 'Budget is required'],
      min: [0, 'Budget is must psotive number'],
    },
    itinerary: [
      {
        day: {
          type: Number,
          required: true,
        },
        activites: {
          type: [String],
          required: true,
          default: [],
        },
      },
    ],
    hotels: [
      {
        name: {
          type: String,
          required: [true, 'Hotel name is requried'],
          trim: true,
        },
        note: {
          type: String,
          default: '',
          trim: true,
        },
      },
    ],
    flights: [
      {
        airline: {
          type: String,
          required: [true, 'Flight name is required'],
        },
        note: {
          type: String,
          default: '',
          trim: true,
        },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Trip', TripSchema);
