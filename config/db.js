const mongoose = require('mongoose');

const MONGODB_URI = process.env.MONGODB_URI;

function startDB() {
  mongoose.connect(MONGODB_URI)
    .then(() => {
      console.log('Connected to MongoDB');
    })
    .catch(err => {
      console.error('Database connection failed:', err.message);
    });
}

module.exports = startDB;