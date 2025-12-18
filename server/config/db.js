const mongoose = require("mongoose");
//auth is useless without storing the users, so we connect mondodb to our app

const connectDB = async () => { //async is used coz it may take time. so only after the completion of this, it'll go to next
  try {
    await mongoose.connect(process.env.MONGO_URI); //connects to mongodb using connection string
    console.log("MongoDB connected");
  } catch (err) { //if connection fails
    console.error(err.message);
    process.exit(1); //stops server
  }
};

module.exports = connectDB; //makes this accesible to index.js
