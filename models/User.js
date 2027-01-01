const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
  username: String,
  email: {
    type: String,
    unique: true
  },
  googleId: String,
  password: String,
  avatar: {
    url: {
      type: String,
      default: "./images/avatar.jpg"
    },
    publicId: String
  },
  status: String,
  phone: Number,
  resume: {
    url: {
      type: String,
      default: "./file/resume.docx"
    },
    publicId: String
  },
  socials: [{
    platform: String,
    link: String
  }],
  skills: {
    type: [],
    default: ["Web Developer", "Graphic Design", "Tech Enthusiast"]
  },
  role: {
    type: String,
    default: "admin"
  }
}, { timestamps: true }
)

module.exports = mongoose.model('User', userSchema)