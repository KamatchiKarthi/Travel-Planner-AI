require('dotenv').config();
const express = require('express');
const path = require('path');
const bcrypt = require('bcryptjs');
var cors = require('cors');
const connectionDB = require('./config/db');
const Userschema = require('./models/User')
const TripRoutes = require('./routes/Triproutes')

const UserRoutes = require('./routes/userRoutes')

const app = express();
const Port = process.env.Port || 5000;

connectionDB();


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  try {
    res.json({
      success: true,
      message: 'Travel Planner API is running',
      time: new Date().toISOString(),
    });
  } catch (error) {
    res.json({
      success: false,
      message: 'Travel Planner error',
    });
  }
});

//routes
// app.use('/traveler/auth', UserRoutes)
app.use('/trip' , TripRoutes)

app.listen(Port, () => {
  console.log(`Server running at http://localhost:${Port}`);
});
