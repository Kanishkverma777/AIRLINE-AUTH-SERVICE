const express = require('express');
const router = express.Router();
const { UserController } = require('../../controllers');
// const { CityMiddleware } = require('../../middleware')

/**
 * api : /api/v1/signup
 * method : POST
 * access : PUBLIC
 * description : create a new user
 */

router.post('/',UserController.createUser);

module.exports = router;