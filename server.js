require('dotenv').config()

const express = require('express')
const User = require('./models/User.js')
const startDB = require('./config/db.js')
const Projects = require('./models/Projects.js')
const passport = require('./config/passport');
const cors = require('cors')

const port = process.env.PORT
const app = express()

app.use(passport.initialize());
app.use(express.json())
app.use(cors())

app.get('/', async (req, res) => {
  try {

    res.redirect("http://localhost:3000/login/")
    // let test = await User.countDocuments()
    // let test2 = await Projects.countDocuments()
    // let test3 = await Projects.find()
    // let test4 = await User.find()
    // // await Projects.deleteMany()
    // res.json({
    //   message: `Hello World, we have ${test} User(s) Account and ${test2} Projects`,
    //   data: [test3, test4]
    // })

  } catch (error) {
    console.log(error)
    res.send(`Hello You, What Is It That You Seek?`)
  }
})

app.use('/auth', require('./routes/google.route.js'))

app.use('/api/auth', require('./routes/auth.route.js'))
app.use('/api', require('./routes/projects.route.js'))

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'error accessing an unknown endpoint'
  });
})

const startServer = () => {
  startDB()
  app.listen(port, () => {
    console.log(`Server is running live on : http://localhost:${port}`)
  })
}

startServer()