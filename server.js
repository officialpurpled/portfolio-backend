require('dotenv').config()

const express = require('express')

const port = process.env.PORT

const app = express()

app.get('/', (req, res) => {
  res.send('Hello World')
})

app.listen(port, () => {
  console.log(`Server is running live on : http://localhost:${port}`)
})