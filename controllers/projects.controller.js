const Projects = require("../models/Projects")

const projectsArray = {
  dev: [{
    id: 1,
    category: "dev", //dev - graphics - analysis
    title: "Lost and Found Management System",
    type: "Backend", //backend frontend fullstack
    stacks: ["ExpressJS", "Cloudinary", "MongoDB"],
    poster: "../images/avater.jpg",
    description: "Backend infrastructure for campus lost & found operations. ReSTful APIs for item registeration, user authentication, search functionality, and notification system.",
    link: "www.google.com",
    status: "ongoing", //ongoing - completed
    state: true //true or false
  }, {
    id: 2,
    category: "dev", //dev - graphics - analysis
    title: "Lost and Found Management System",
    type: "Frontend", //backend frontend fullstack
    stacks: ["React", "ChackraUI", "MotionJS"],
    poster: "../images/avater.jpg",
    description: "Frontend infrastructure for campus lost & found operations. ReSTful APIs for item registeration, user authentication, search functionality, and notification system.",
    link: "www.google.com",
    status: "ongoing", //ongoing - completed
    state: true //true or false
  }, {
    id: 3,
    category: "dev", //dev - graphics - analysis
    title: "Lost and Found Management System",
    type: "Fullstack",
    stacks: ["React", "NodeJS", "ExpressJS", "MongoDB"],
    poster: "../images/avater.jpg",
    description: "Fullstack infrastructure for campus lost & found operations. ReSTful APIs for item registeration, user authentication, search functionality, and notification system.",
    link: "www.google.com",
    status: "Completed", //ongoing - completed
    state: true //true or false
  }],
  graphics: [{
    id: 1,
    category: "graphics", //dev - graphics - analysis
    title: "Lost and Found Management System",
    type: "flyer", //backend frontend fullstack
    // stacks: ["ExpressJS", "Cloudinary", "MongoDB"],
    poster: "../images/avater.jpg",
    description: "Backend infrastructure for campus lost & found operations. ReSTful APIs for item registeration, user authentication, search functionality, and notification system.",
    link: "www.google.com",
    // status: "ongoing", //ongoing - completed
    state: true //true or false
  }, {
    id: 2,
    category: "graphics", //dev - graphics - analysis
    title: "Lost and Found Management System",
    type: "banner", //backend frontend fullstack
    // stacks: ["ExpressJS", "Cloudinary", "MongoDB"],
    poster: "../images/avater.jpg",
    description: "Backend infrastructure for campus lost & found operations. ReSTful APIs for item registeration, user authentication, search functionality, and notification system.",
    link: "www.google.com",
    // status: "ongoing", //ongoing - completed
    state: true //true or false
  }, {
    id: 3,
    category: "graphics", //dev - graphics - analysis
    title: "Lost and Found Management System",
    type: "card",
    // stacks: ["PowerBI"],
    poster: "../images/avater.jpg",
    description: "Backend infrastructure for campus lost & found operations. ReSTful APIs for item registeration, user authentication, search functionality, and notification system.",
    link: "www.google.com",
    // status: "ongoing", //ongoing - completed
    state: true //true or false
  }],
  analysis: [{
    id: 1,
    category: "analysis", //dev - graphics - analysis
    title: "Lost and Found Management System",
    // type: "Backend", //backend frontend fullstack
    stacks: ["Excel"],
    poster: "../images/avater.jpg",
    description: "Backend infrastructure for campus lost & found operations. ReSTful APIs for item registeration, user authentication, search functionality, and notification system.",
    link: "www.google.com",
    status: "ongoing", //ongoing - completed
    isVisible: true //true or false
  }, {
    id: 2,
    category: "analysis", //dev - graphics - analysis
    title: "Lost and Found Management System",
    // type: "Backend", //backend frontend fullstack
    stacks: ["Tablue"],
    poster: "../images/avater.jpg",
    description: "Backend infrastructure for campus lost & found operations. ReSTful APIs for item registeration, user authentication, search functionality, and notification system.",
    link: "www.google.com",
    // status: "ongoing", //ongoing - completed
    state: true //true or false
  }, {
    id: 3,
    category: "analysis", //dev - graphics - analysis
    title: "Lost and Found Management System",
    // type: "Backend",
    stacks: ["PowerBI"],
    poster: "../images/avater.jpg",
    description: "Backend infrastructure for campus lost & found operations. ReSTful APIs for item registeration, user authentication, search functionality, and notification system.",
    link: "www.google.com",
    // status: "ongoing", //ongoing - completed
    state: true //true or false
  }]
}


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

//test
const oneProject = async (req, res) => {
  const path = req.params.path
  const id = Number(req.params.id)

  console.log(path)

  if (path && !id) {
    return res.send("please specify valid id")
  }

  let filtered
  if (path === 'dev') {
    filtered = projectsArray.dev.filter(p => p.id === id)
  } else if (path === 'analysis') {
    filtered = projectsArray.analysis.filter(p => p.id === id)
  } else if (path === 'graphics') {
    filtered = projectsArray.graphics.filter(p => p.id === id)
  } else {
    return res.send('the path is not found')
  }

  if (!filtered) return res.send('not found')

  return res.send(filtered)
}


module.exports = { getProjects, addProject, addProjects, closeProject }