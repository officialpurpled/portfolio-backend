const User = require("../models/User")
const { uploadImage, uploadResume } = require("../middlewares/upload")

const allowedField = ['status', 'socials', 'skills', 'phone']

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

const updateProfile = async (req, res) => {
  try {
    const updates = {}

    for (const field of allowedField) {
      const value = req.body[field]
      if (value === undefined || value === '') {
        continue
      }

      if (field === 'socials' || field === 'skills') {
        let arrayValue
        try {
          arrayValue = typeof value === 'string' ? JSON.parse(value) : value
        } catch (error) {
          return res.status(400).json({
            success: false,
            message: `Invalid ${field} format`
          })
        }

        if (!Array.isArray(arrayValue)) {
          return res.status(400).json({
            success: false,
            message: `${field} must be an array`
          })
        }

        updates[field] = arrayValue
        continue
      }

      updates[field] = value
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid profile fields provided"
      })
    }

    const updatedProfile = await User.findOneAndUpdate(
      { email: req.user.email },
      { $set: updates },
      { new: true, runValidators: true }
    ).select("-password -_id -__v -googleId")

    if (!updatedProfile) {
      return res.status(404).json({
        success: false,
        message: "No record found"
      })
    }

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: updatedProfile
    })
  } catch (error) {
    console.error(error)

    if (error.name === 'ValidationError' || error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: error.message
      })
    }

    return res.status(500).json({
      success: false,
      message: "Unexpected error occurred"
    })
  }
}
const updateAvatar = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload an avatar image"
      })
    }

    const result = await uploadImage(req.file, 'avatar')
    const updatedProfile = await User.findOneAndUpdate(
      { email: req.user.email },
      {
        $set: {
          'avatar.url': result.secure_url,
          'avatar.publicId': result.public_id
        }
      },
      { new: true, runValidators: true }
    ).select("-password -_id -__v -googleId")

    if (!updatedProfile) {
      return res.status(404).json({
        success: false,
        message: "No record found"
      })
    }

    return res.status(200).json({
      success: true,
      message: "Avatar updated successfully",
      data: updatedProfile
    })
  } catch (error) {
    console.error(error)

    if (error.name === 'ValidationError' || error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: error.message
      })
    }

    return res.status(500).json({
      success: false,
      message: "Unexpected error occurred"
    })
  }
}
const updateResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a PDF or DOCX resume"
      })
    }

    const result = await uploadResume(req.file)
    const updatedProfile = await User.findOneAndUpdate(
      { email: req.user.email },
      {
        $set: {
          resume: {
            url: result.secure_url,
            publicId: result.public_id
          }
        }
      },
      { new: true, runValidators: true }
    ).select("-password -_id -__v -googleId")

    if (!updatedProfile) {
      return res.status(404).json({
        success: false,
        message: "No record found"
      })
    }

    return res.status(200).json({
      success: true,
      message: "Resume updated successfully",
      data: updatedProfile
    })
  } catch (error) {
    console.error(error)

    if (error.name === 'ValidationError' || error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: error.message
      })
    }

    return res.status(500).json({
      success: false,
      message: "Unexpected error occurred"
    })
  }
}

module.exports = { getProfile, updateProfile, updateAvatar, updateResume }