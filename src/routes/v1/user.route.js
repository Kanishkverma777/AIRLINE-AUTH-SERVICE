const express = require('express');
const router = express.Router();
const { UserController } = require('../../controllers');
const { AuthMiddleware } = require('../../middleware')

/**
 * api : /api/v1/users/signup
 * method : POST
 * access : PUBLIC
 * description : create a new user
 */

router.post('/signup',AuthMiddleware.validateSignupRequest,UserController.createUser);

/**
 * api : /api/v1/users/signin
 * method : POST
 * access : PUBLIC
 * description : sign in a user
 */

router.post('/signin',AuthMiddleware.validateSigninRequest,UserController.signIn);

/**
 * api : /api/v1/users/roles
 * method : POST
 * access : PUBLIC
 * description : add role to a user
 */

router.post('/roles',AuthMiddleware.checkAuth,AuthMiddleware.authorizeAdmin,UserController.addRoleToUser);

module.exports = router;