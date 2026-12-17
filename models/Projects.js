const mongoose = require("mongoose")

const projectSchema = new mongoose.Schema({
  category: {
    type: String,
    enum: ["dev", "graphic", "analysis"],
    required: true
  },
  title: {
    type: String,
    required: true
  },
  type: {
    type: String,
    required: true
  },
  stacks: [],
  poster: {
    url: {
      type: String,
      default: '../images/temp.jpg'
    },
    publicId: String
  },
  description: String,
  link: {
    github: String,
    preview: String,
    live: String
  },
  status: {
    type: String,
    default: "ongoing",
    enum: ["ongoing", "completed"]
  },
  isVisible: {
    type: Boolean,
    default: false
  }
})

module.exports = mongoose.model("Projects", projectSchema)