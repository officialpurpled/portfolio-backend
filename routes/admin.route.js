const express = require('express')

const { getProjects, closeProject, addProject, addProjects, updateProject } = require('../controllers/projects.controller')
const { getProfile } = require("../controllers/profile.controller")

const authToken = require('../middlewares/authToken.middleware')
const { storeProjectImage } = require('../middlewares/upload')

const route = express.Router()

//profile route
route.get('/profile', authToken, getProfile)


//projects route
route.get('/projects', authToken, getProjects)
route.post("/add-project", authToken, storeProjectImage, addProject)
route.post("/add-projects", authToken, addProjects)

//edit project
route.patch('/edit-project', authToken, storeProjectImage, updateProject)

route.put('/close-project', authToken, closeProject)

module.exports = route