const { Schema, model } = require("mongoose");

const AboutSchema = new Schema({
  type: {
    type: String,
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
});

module.exports = model("About", AboutSchema);
