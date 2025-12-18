const express = require("express"); //to creater router
const { signup, login } = require("../controllers/authController"); //imports logic functions

const router = express.Router(); //route handler

//maps the requests to the corresponding functions described in the authController
router.post("/signup", signup);
router.post("/login", login);

//exports router to index.js
module.exports = router;
