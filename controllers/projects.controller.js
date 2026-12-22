const Projects = require("../models/Projects")

const getProjects = async (req, res) => {
  try {
    const projects = await Projects.find({ isVisible: true })

    if (projects.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No Project Uploaded"
      })
    }

    return res.status(200).json({
      success: true,
      message: "project fetched successfully",
      data: projects
    })

  } catch (error) {
    console.log(error.message)

    return res.status(500).json({
      success: false,
      message: "Unexpected error"
    })
  }
}

const addProject = async (req, res) => {
  try {
    const newProject = req.body

    if (!newProject.category || !newProject.title) {
      return res.status(404).json({
        success: false,
        message: "Please input the required field"
      })
    }

    // const category = newProject.category
    const saveProject = await Projects.create(newProject)

    if (!saveProject) {
      return res.status(403).json({
        success: false,
        message: "Project saved unsuccessful"
      })
    }

    return res.status(200).json({
      success: true,
      message: "New project added successfully"
    })

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unexpected error"
    })
  }
}

const addProjects = async (req, res) => {
  try {
    const projectArr = req.body

    if (!Array.isArray(projectArr) || !projectArr) {
      return res.status(404).json({
        success: false,
        message: "Please input the required fields"
      })
    }

    if (projectArr.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Please input the required field"
      })
    }

    projectArr.forEach(project => {
      if (!project.category) {
        return res.status(404).json({
          success: false,
          message: "Please select the category field"
        })
      }

      if (project.status === "done") {
        project.status = "completed"
      }
      if (project.status === "pending") {
        project.status = "ongoing"
      }
      if (project.category === "graphics") {
        project.category = "graphic"
      }

      Projects.create(project)
    });
    // if (!saveProject) {
    //   return res.status(403).json({
    //     success: false,
    //     message: "Project saved unsuccessful"
    //   })
    // }

    return res.status(200).json({
      success: true,
      message: "Projects added successfully"
    })

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unexpected error"
    })
  }
}

const closeProject = async (req, res) => {
  try {
    const { pId, newState } = req.body

    if (!pId || !newState) {
      return res.status(401).json({
        success: false,
        message: "Fill in the required info"
      })
    }

    const updateProject = await Projects.findByIdAndUpdate({ _id: pId }, { isVisible: newState })

    if (!updateProject) {
      return res.status(401).json({
        success: false,
        message: "Unable to update project"
      })
    }

    return res.status(200).json({
      success: true,
      message: "Project updated successfully"
    })

  } catch (error) {
    console.log(error.message)
    return res.status(500).json({
      success: false,
      message: "Unexpected error occur"
    })
  }
}

module.exports = { getProjects, addProject, addProjects, closeProject }