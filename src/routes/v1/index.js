const express = require('express');
const { infoController } = require('../../controllers');
const UserRoute = require('./user.route');
const { AuthMiddleware } = require('../../middleware');

const router = express.Router();

router.get('/info', AuthMiddleware.checkAuth, infoController.info);

// for user signup
router.use('/users', UserRoute)

module.exports = router;