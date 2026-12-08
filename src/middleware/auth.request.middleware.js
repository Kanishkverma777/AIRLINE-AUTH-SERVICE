const { StatusCodes } = require('http-status-codes');
const { errorResponse } = require('../utils/common'); 
const AppError = require('../utils/errors/app.error');
const UserService = require('../services/user.service');

// for signup request validation
function validateSignupRequest(req, res, next) {
    
    if( !req.body.name ){
        errorResponse.message = 'Something went wrong while creating the user';
        errorResponse.error = new AppError(['name not found in the incoming request'], StatusCodes.BAD_REQUEST);
        return res
                .status(StatusCodes.BAD_REQUEST)
                .json(errorResponse);
    }

    if( !req.body.email ){
        errorResponse.message = 'Something went wrong while creating the user';
        errorResponse.error = new AppError(['email not found in the incoming request'], StatusCodes.BAD_REQUEST);
        return res
                .status(StatusCodes.BAD_REQUEST)
                .json(errorResponse);
    }

    if( !req.body.password ){
        errorResponse.message = 'Something went wrong while creating the user';
        errorResponse.error = new AppError(['password not found in the incoming request'], StatusCodes.BAD_REQUEST);
        return res
                .status(StatusCodes.BAD_REQUEST)
                .json(errorResponse);
    }
    
    next();
}

// for signin request validation
function validateSigninRequest(req, res, next) {
    
    if( !req.body.email ){
        errorResponse.message = 'Something went wrong while creating the user';
        errorResponse.error = new AppError(['email not found in the incoming request'], StatusCodes.BAD_REQUEST);
        return res
                .status(StatusCodes.BAD_REQUEST)
                .json(errorResponse);
    }

    if( !req.body.password ){
        errorResponse.message = 'Something went wrong while creating the user';
        errorResponse.error = new AppError(['password not found in the incoming request'], StatusCodes.BAD_REQUEST);
        return res
                .status(StatusCodes.BAD_REQUEST)
                .json(errorResponse);
    }
    
    next();
}

// for protecting apis with authentication
async function checkAuth(req, res, next) {

    try {

        const response = await UserService.isAutenticated(req.headers['x-access-token']);
        if(response) {
            req.user = response;
            next();
        }

    }catch(error) {

        return res
                .status(error.statusCode)
                .json(error);

    }
}

module.exports = {
    validateSignupRequest,
    validateSigninRequest,
    checkAuth
}