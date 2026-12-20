const express = require('express')
const { getProjects, closeProject, addProject, addProjects } = require('../controllers/projects.controller')
const authToken = require('../middlewares/authToken.middleware')

const route = express.Router()

route.get('/projects', authToken, getProjects)

route.post("/add-project", authToken, addProject)
route.post("/add-projects", authToken, addProjects)

route.put('/close-project', authToken, closeProject)
//test
// route.get('/projects/:path/:id', oneProject)

module.exports = route