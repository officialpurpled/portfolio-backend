const jwt = require("jsonwebtoken")
const bcrypt = require("bcrypt")
const User = require("../models/User")

const login = async (req, res) => {
  try {
    const { email, password, accessId } = req.body

    if (!email || !password || !accessId) {
      return res.status(401).json({
        success: false,
        message: "Please fill in all required field"
      })
    }

    const admin = await User.findOne({ email })

    if (!admin) {
      return res.status(400).json({
        success: false,
        message: "No record found"
      })
    }

    const vPassword = await bcrypt.compare(password, admin.password)
    const vId = accessId === process.env.TEMP_OTP

    if (!vPassword || !vId) {
      return res.status(400).json({
        success: false,
        message: "Incorrect passkey provided"
      })
    }

    const token = jwt.sign({ email: admin.email, username: admin.username }, process.env.ACCESS_KEY, { expiresIn: '30m' })

    return res.status(200).json({
      success: true,
      message: "Logged in successfully",
      data: token
    })
  } catch (error) {
    console.log('Error Message: ', error)

    return res.status(500).json({
      success: false,
      message: 'Something went wrong, Please try again'
    })
  }
}

const forgetPassword = async (req, res) => {
  try {
    const { newPassword, email, accessId } = req.body

    if (!newPassword || !email || !accessId) {
      return res.status(401).json({
        success: false,
        message: "Please input all required field"
      })
    }

    const vId = accessId === process.env.TEMP_OTP
    if (!vId) {
      return res.status(400).json({
        success: false,
        message: "Incorrect Access Key"
      })
    }

    const admin = await User.findOne({ email: email })

    if (!admin || admin.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No record found"
      })
    }

    const hashPassword = await bcrypt.hash(newPassword, 11)
    const uAdmin = await User.findByIdAndUpdate(admin._id, { password: hashPassword })

    if (!uAdmin) {
      return res.status(403).json({
        success: false,
        message: "Password Update Unsuccessful"
      })
    }

    return res.status(200).json({
      success: true,
      message: "Password Updated Successfully"
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Something went wrong, Please try again'
    })
  }
}

module.exports = { login, forgetPassword }