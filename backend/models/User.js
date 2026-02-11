const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  language: {
    type: String,
    default: "en",
  },
});

module.exports = mongoose.model("User", userSchema);
