// models/fruit.js
const mongoose = require('mongoose')

const fruitSchema = new mongoose.Schema({
  name: String,
  image: String,
  isReadyToEat: Boolean
} , 
{ timestamps: true })

//compile it - create an object that has different methods
// pass the model name and the schema  
const Fruit = mongoose.model('Fruit', fruitSchema)

// export the model to make it available on javascript file 
module.exports = Fruit
