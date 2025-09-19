const Trip = require('../models/Tripscheme');
const generateAI = require('../service/service');

async function createTrip(req, res) {
  try {
    const { name, destination, startDate, endDate, budget } = req.body;
    if (!destination) return res.status(400).json({ message: 'Destination is required' });

    const aiResult = await generateAI({ destination, startDate, endDate, budget });

    if (!aiResult || !aiResult.itinerary || aiResult.itinerary.length === 0) {
      return res.status(500).json({
        success: false,
        message: 'ai return not a valid itinerary ',
      });
    }

    const { itinerary, hotels = [], flights = [], summary = '' } = aiResult;

    const trip = new Trip({
      name: name || aiResult.summary,
      destination,
      startDate: startDate ? new Date(startDate) : undefined,
      endDate: endDate ? new Date(endDate) : undefined,
      budget,
      itinerary,
      hotels,
      flights,

    });

    const saved = await trip.save();
    res.status(201).json({
      success : true,
      message : 'created a trip',
      saved
    });
  } catch (error) {
    console.error('Error creating trip:', error.message);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
}

async function getTrips(req, res) {
  try {
    const trips = await Trip.find().sort({ createdAt: -1 }).limit(20);
    res.json(trips);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
}

module.exports = {createTrip ,getTrips };
