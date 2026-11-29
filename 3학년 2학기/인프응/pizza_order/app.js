var express = require('express'); // 추가
var pizzaRouter = require('./routes/pizza');

var app = express(); // 추가

app.use('/pizza', pizzaRouter);

module.exports = app; // 추가