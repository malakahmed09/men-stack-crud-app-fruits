// server.js
const express = require('express')
const morgan = require('morgan')
const app = express()

app.use(morgan('dev'))
app.use(express.urlencoded({ extended: false }))

app.get('/', (req, res) => {
  res.send('Our Fruits app is running!')
})

app.listen(3000, () => {
  console.log('Listening on port 3000')
})
