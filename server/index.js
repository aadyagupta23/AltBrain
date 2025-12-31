const express = require("express"); //has inbuilt libraries which are helpful
const cors = require("cors"); //middleware, which allows frontend to talk to backend. Without this, browser blocks requests
require("dotenv").config(); //protects the passwords

const connectDB = require("./config/db") //imports database, so connects DB to your app
const app = express(); //creates express application

connectDB(); //ensures DB is ready
app.use(cors()); //enables the middleware for incoming requests
app.use(express.json()); //allows server to read requests in the form of json

//sample test
app.get("/", (req, res) => {
  res.send("Alt Brain API running");
});
//any route starting with /api/auth goes to authRoutes.js
app.use("/api/auth", require("./routes/authRoutes"));


const PORT = process.env.PORT || 5000;
//starts the server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


//Routes= where requests come in
//Controllers= what happens aka the logic
//Models= how data is stored
//Middleware= which one to allow
