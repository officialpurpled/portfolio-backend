const express = require('express')

const { getProjects, closeProject, addProject, addProjects } = require('../controllers/projects.controller')
const { getProfile } = require("../controllers/profile.controller")

const authToken = require('../middlewares/authToken.middleware')

const route = express.Router()

//profile route
route.get('/profile', authToken, getProfile)


//projects route
route.get('/projects', authToken, getProjects)
route.post("/add-project", authToken, addProject)
route.post("/add-projects", authToken, addProjects)
route.put('/close-project', authToken, closeProject)

module.exports = route