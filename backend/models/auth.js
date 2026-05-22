const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: String,
  email: String,
  password: String,
  role: {
    type: Number,
    default: 0, // 0 = normal user, 1 = admin
  }
});

module.exports = mongoose.model("User", userSchema);
