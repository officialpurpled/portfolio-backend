const { uploadImage } = require("../middlewares/upload")
const Projects = require("../models/Projects")

const allowedField = ['category', 'title', 'type', 'stacks', 'description', 'link', 'status']

const getProjects = async (req, res) => {
  try {
    const projects = await Projects.find()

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
    const file = req.file

    if (!newProject.category || !newProject.title) {
      return res.status(404).json({
        success: false,
        message: "Please input the required field"
      })
    }

    if (newProject.status === "done") {
      newProject.status = "completed"
    }

    if (file) {
      const result = await uploadImage(file, 'project')

      newProject['poster.url'] = result.secure_url
      newProject['poster.publicId'] = result.public_id
    }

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
    console.log(error.message)
    return res.status(500).json({
      success: false,
      message: 'Something went wrong, Please try again'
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
    console.log(error.message)

    return res.status(500).json({
      success: false,
      message: 'Something went wrong, Please try again'
    })
  }
}

const updateProject = async (req, res) => {
  try {
    const file = req.file

    if (!req.body.id) {
      return res.status(403).json({
        success: false,
        message: 'No ID provided',
      })
    }

    const updates = {}

    for (const field of allowedField) {
      const value = req.body[field]
      if (value === undefined || value === '') {
        continue
      }

      if (field === 'link') {
        let linkObj
        try {
          linkObj = typeof value === 'string' ? JSON.parse(value) : value
        } catch (error) {
          return res.status(400).json({
            success: false,
            message: 'Invalid link format'
          })
        }

        if (!linkObj || typeof linkObj !== 'object' || Array.isArray(linkObj)) {
          return res.status(400).json({
            success: false,
            message: 'Invalid link format'
          })
        }

        for (const prop of ['github', 'preview', 'live']) {
          if (linkObj[prop] !== undefined && linkObj[prop] !== '') {
            updates[`link.${prop}`] = linkObj[prop]
          }
        }
        continue
      }

      if (field === 'stacks') {
        let stacks
        try {
          stacks = typeof value === 'string' ? JSON.parse(value) : value
        } catch (error) {
          return res.status(400).json({
            success: false,
            message: 'Invalid stacks format'
          })
        }

        if (!Array.isArray(stacks)) {
          return res.status(400).json({
            success: false,
            message: 'Stacks must be an array'
          })
        }

        updates.stacks = stacks
        continue
      }

      updates[field] = value
    }

    if (file) {
      const result = await uploadImage(file, 'project')

      updates['poster.url'] = result.secure_url
      updates['poster.publicId'] = result.public_id
    }

    const updatedProject = await Projects.findByIdAndUpdate(
      req.body.id,
      { $set: updates },
      { new: true, runValidators: true }
    )

    if (!updatedProject) {
      return res.status(400).json({
        success: false,
        message: 'Failed to update project'
      })
    }

    return res.status(200).json({
      success: true,
      message: 'Project updated successfully'
    })
  } catch (error) {
    console.log(error.message)

    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: error.message
      })
    }

    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid project id format'
      })
    }

    return res.status(500).json({
      success: false,
      message: 'Something went wrong, Please try again'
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
      message: 'Something went wrong, Please try again'
    })
  }
}

module.exports = { getProjects, addProject, addProjects, updateProject, closeProject }