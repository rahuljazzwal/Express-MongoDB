const express = require('express');
const app = express();
const port = 3000;
app.listen(port);
const User = require('./userModel');

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/create', async (req, res) => {
  const user = await User.create({name:'Rahul', email:'yeprahul@gmail.com', age:21});
    res.send(user);
});

app.get('/read', async (req, res) => {
  const user = await User.find();
    res.send(user);
});

app.get('/update', async (req, res) => {
    const user = await User.findOneAndUpdate({email: 'yeprahul@gmail.com'}, {name:'Rahul Kumar'}, {new:true});
  res.send(user);
});

app.get('/delete', async (req, res) => {
    const user = await User.findOneAndDelete({email: 'yeprahul@gmail.com'});
  res.send(user);
});