const jwt = require("jsonwebtoken")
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

    const admin = await User.findOne({ email: email, })

    if (!admin || admin.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No record found"
      })
    }

    const vPassword = await bcrypt.compare(password, admin.password)
    const vId = accessId === process.env.TEMP_OTP

    if (!vPassword && !vId) {
      return res.status(400).json({
        success: false,
        message: "Incorrect passkey provided"
      })
    }

    const token = jwt.sign({ username: admin.username }, process.env.ACCESS_KEY, { expiresIn: '30m' })

    return res.status(200).json({
      success: true,
      message: "Logged in successfully",
      data: token
    })
  } catch (error) {
    console.log('Error Message: ', error)

    return res.status(500).json({
      success: false,
      message: "Unexpected error occur."
    })
  }

}

module.exports = { login }