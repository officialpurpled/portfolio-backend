const jwt = require("jsonwebtoken")

const authToken = async (req, res, next) => {
  const authheader = req.header("Authorization")
  console.log(authheader)
  try {
    const token = authheader && authheader.split(' ')[1]

    if (!token || token === null) {
      return res.status(401).json({
        success: false,
        message: "Please login",
        redirect: true
      })
    }

    const isValid = jwt.verify(token, process.env.ACCESS_KEY)
    if (!isValid) {
      return res.status(400).json({
        success: false,
        message: "Please login",
        redirect: true
      })
    }

    next()
  } catch (error) {
    console.log(error.message)

    return res.status(500).json({
      success: false,
      message: "Unexpected error",
      redirect: true
    })
  }
}

module.exports = authToken