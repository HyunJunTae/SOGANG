const express = require('express');
const path = require('path');
const pizzaRouter = require('./routes/pizza');
const registerRouter = require('./routes/register');

const app = express();

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade');

app.use('/pizza', pizzaRouter);
app.use('/Register', registerRouter);

module.exports = app;