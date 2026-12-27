const jwt = require("jsonwebtoken")

const authToken = (req, res, next) => {
  try {
    const authHeader = req.header("Authorization")
    const parts = authHeader ? authHeader.trim().split(/\s+/) : []
    const [scheme, token, ...extraParts] = parts

    if (
      parts.length !== 2 ||
      scheme.toLowerCase() !== "bearer" ||
      !token ||
      extraParts.length
    ) {
      return res.status(401).json({
        success: false,
        message: "Malformed Token. Please login",
        redirect: true
      })
    }

    const payload = jwt.verify(token, process.env.ACCESS_KEY)
    req.user = payload

    next()
  } catch (error) {
    if (
      error.name === "JsonWebTokenError" ||
      error.name === "TokenExpiredError" ||
      error.name === "NotBeforeError"
    ) {
      return res.status(401).json({
        success: false,
        message: "Expired Token. Please login",
        redirect: true
      })
    }

    console.error(error)

    return res.status(500).json({
      success: false,
      message: "Unexpected error",
      redirect: true
    })
  }
}

module.exports = authToken