const { register, Login } = require('../controllers/authcontrollers');
const express = require('express');
const checktokenValid = require('../middleware/authmiddlware');

const UserRoutes = require('express').Router();

UserRoutes.post('/register', register);

UserRoutes.post('/Login', Login);

module.exports = UserRoutes;
