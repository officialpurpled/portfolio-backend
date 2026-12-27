const express = require('express')
const { getProjects, closeProject, addProject, addProjects } = require('../controllers/projects.controller')
const authToken = require('../middlewares/authToken.middleware')

const route = express.Router()

route.get('/projects', getProjects)

module.exports = route