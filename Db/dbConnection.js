const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();


async function dbCon() {
 try {
  await mongoose.connect(process.env.MONGO_URL);
    console.log('Connected to MongoDB successfully!');
 } catch (error) {
    console.error('Failed to connect to MongoDB:', error);
 }   
}

module.exports = dbCon;