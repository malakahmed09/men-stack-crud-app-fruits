// server.js
const express = require('express')
const morgan = require('morgan')
const app = express()

app.use(morgan('dev'))
app.use(express.urlencoded({ extended: false }))
// send the file to the browser 
app.use(express.static('public'))

//array 
const fruits = [];


// render the home page 
app.get('/', (req, res) => {
  res.render('home.ejs')
})

// render the fruits page 
app.get('/fruits/new', (req, res) => {
  res.render('fruits/new.ejs')
})


app.post('/fruits', (req, res) => {

  if (req.body.isReadyToEat === 'on') {
    req.body.isReadyToEat = true;
  } else {
    req.body.isReadyToEat = false;
  }

  fruits.push(req.body)
  console.log(fruits)
  res.redirect('/fruits');
});

app.get('/fruits', (req, res) => {
  res.render('fruits/index.ejs' , {
    fruits : fruits
  })
})

app.listen(3000, () => {
  console.log('Listening on port 3000')
})
