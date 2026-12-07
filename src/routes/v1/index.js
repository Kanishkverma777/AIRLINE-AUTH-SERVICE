const express = require('express');
const { infoController } = require('../../controllers');
const UserRoute = require('./user.route');

const router = express.Router();

router.get('/info', infoController.info);

// for user signup
router.use('/signup', UserRoute)

module.exports = router;