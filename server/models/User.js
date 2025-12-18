//this file is for defining the user structure like what data is stored for each user
const mongoose = require("mongoose"); //required to define a schema

const userSchema = new mongoose.Schema( //new schema or model
  {
    name: {
      type: String,
      required: true, //must rqd
    },
    email: {
      type: String,
      required: true,
      unique: true, //prevents duplicates
    },
    password: {
      type: String, //stores hashed passwords
      required: true,
    },
  },
  { timestamps: true } //automatically adds createdAt and updatedAt
);

module.exports = mongoose.model("User", userSchema); //we now created a model named User, which we'll use to access
