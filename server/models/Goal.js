const mongoose = require("mongoose");

//the model for goal will primarily consist of
//1. name/title of the goal
//2. any description
//3. progress
//4. when was it created and updated
//5. who is it?

const goalSchema = new mongoose.Schema(
  {
    title: { 
      type: String,
      required: true, //cant compromise
    },
    description: {
      type: String,
    },
    user: {
        //so basically we are linking goal to the appropriate user
      type: mongoose.Schema.Types.ObjectId, //stores the id of the user currently logged in
      ref: "User",
      required: true,
    },
    progress: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Goal", goalSchema); //registers the model with mongodb
