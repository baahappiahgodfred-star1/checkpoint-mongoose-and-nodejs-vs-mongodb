const mongoose = require('mongoose');

// Connect to MongoDB Atlas using the URI stored in .env.
// Returns a promise so index.js can wait for the connection
// before starting the server.
const connectDB = () => {
  return mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  });
};

module.exports = connectDB;
