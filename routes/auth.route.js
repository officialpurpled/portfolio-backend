const express = require("express")

const { login, forgetPassword } = require("../controllers/auth.controller")

const route = express.Router()

route.post('/login', login)
route.patch('/forgot', forgetPassword)

module.exports = route