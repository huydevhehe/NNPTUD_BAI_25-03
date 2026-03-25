var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

// DB
require('./utils/db');

var app = express();

// ================= MIDDLEWARE =================
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// ================= DEBUG ROUTES =================
function loadRoute(path) {
  const route = require(path);
  console.log(`LOAD ${path} →`, typeof route);
  return route;
}

// ================= ROUTES =================

// index
app.use('/', loadRoute('./routes/index'));

// API
app.use('/api/v1/users', loadRoute('./routes/users'));
app.use('/api/v1/roles', loadRoute('./routes/roles'));
app.use('/api/v1/products', loadRoute('./routes/products'));
app.use('/api/v1/categories', loadRoute('./routes/categories'));

// AUTH
app.use('/auth', loadRoute('./routes/auth'));

// ================= 404 =================
app.use(function (req, res, next) {
  res.status(404).json({
    message: "API Not Found"
  });
});

// ================= ERROR HANDLER =================
app.use(function (err, req, res, next) {
  console.error("ERROR:", err);

  res.status(err.status || 500).json({
    message: err.message || "Server error"
  });
});

module.exports = app;