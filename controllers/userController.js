const User = require('../models/User');

const createUser = async (req, res) => {
  try {
    const { name, email, password, username } = req.body;
    const user = new User({ name, email, password, username });
    const savedUser = await user.save();
    res.status(201).json(savedUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

module.exports = { createUser };