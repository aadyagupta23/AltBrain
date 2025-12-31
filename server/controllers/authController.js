const User = require("../models/User"); //imports the model User to interact with DB
const bcrypt = require("bcryptjs"); //used to hash and compare passwords
const jwt = require("jsonwebtoken"); //used to generate authentication tokens

// SIGNUP
exports.signup = async (req, res) => {
  try {
    const { name, email, password } = req.body; //extracts data sent from frontend

    //check existing user
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User Already Exists!" }); //prevents duplication
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10); //hashes passwords

    // create user if it is new
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    // generate token using which you can access the data
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" } //token valid for 7 days
    );

    //sends back token
    res.status(201).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Signup failed" });
  }
};

// LOGIN
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    //finding if the user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    //sees if the password is matching
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    //generates jwt token for access of data
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    //sends token back to frontend
    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Login failed" });
  }
};
