const User = require("../models/User")

const getProfile = async (req, res) => {
  try {
    const email = req.user.email

    const admin = await User.findOne({ email }).select("-password -_id -__v -googleId")

    if (!admin) {
      return res.status(400).json({
        success: false,
        message: "No record found"
      })
    }

    return res.status(200).json({
      success: true,
      message: "Profile fetched successfully",
      data: admin
    })

  } catch (error) {
    console.error(error)

    return res.status(500).json({
      success: false,
      message: "Unexpected error occurred"
    })
  }
}

const updateProfile = async (req, res) => { }
const updateAvatar = async (req, res) => { }
const updateResume = async (req, res) => { }

module.exports = { getProfile, updateProfile, updateAvatar, updateResume }