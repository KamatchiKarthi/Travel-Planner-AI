const mongoose = require('mongoose');
require('dotenv').config();

const URI = process.env.URI;
//  || 'mongodb://localhost:27017/TravelPlanner';

async function connectionDB() {
  //   console.log('connecting db url', URI);

  try {
    await mongoose.connect(URI, {
      // useNewUrlParser: true,
      // useUnifiedTopology: true,
      family: 4,
    });

    console.log('DB Connected Successfully');
  } catch (error) {
    console.log('DB Connection failed', error);
  }
}

module.exports = connectionDB;
