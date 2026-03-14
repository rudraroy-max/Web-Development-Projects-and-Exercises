const express = require('express')
const app = express()
const mongoose = require('mongoose');
const port = 3000
const Employee = require("./models/employee");
const employee = require('./models/employee');

mongoose.connect('mongodb://127.0.0.1:27017/company');
app.set('view engine', 'ejs');

const getRandom = (arr)=>{
  let rno = Math.floor(Math.random()*(arr.length-1) );
  return arr[rno];
}

app.get('/', (req, res) => {
  res.render('index', { foo: 'FOO' });
})
app.get('/generate', async (req, res) => {

  await Employee.deleteMany({});

  let randomNames= ['Rudra','cap','kuchbhi']
  let randomLang=["c++","python","js"]
  let randomCities= ["kolkata","mumbai","dublin"]
  for (let i = 0; i < 10; i++) {
    let e = await Employee.create({
      name: getRandom(randomNames),
      salary: Math.floor(Math.random()*22000),
      language: getRandom(randomLang),
      city: getRandom(randomCities),
      isManager: (Math.random()>0)?true:false
    })
    // await e.save()
    console.log(e)
  }
  res.render('index', { foo: 'FOO' });
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
