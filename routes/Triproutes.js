const { createTrip, getTrips } = require('../controllers/tripcontroller');

const TripRoutes = require('express').Router();

TripRoutes.post('/create', createTrip);

TripRoutes.get('/get', getTrips);

module.exports = TripRoutes;
