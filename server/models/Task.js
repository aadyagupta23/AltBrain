const mongoose = require("mongoose");

//tasks are a subset of goals
//each goal has a certain no of tasks inside it which are to be completed
//we dont have this inside goals as tasks change frequently, and handling them separately is better
//goal is a longterm objective while the tasks in it are short term

//the task model goes like
//1. title (mandatory)
//2. completion: done/incomplete
//3. under which goal?
//4. timestamps

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    completed: {
      type: Boolean,
      default: false,
    },
    goal: { 
      type: mongoose.Schema.Types.ObjectId, //links task to goal
      ref: "Goal",
      required: true, //mandatory as indeoendednt task cannot exist
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Task", taskSchema); //registers the model so that it can laster be used in controllers 
//like taksk.find(), task.create(), etc.
