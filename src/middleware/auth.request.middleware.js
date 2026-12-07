const { StatusCodes } = require('http-status-codes');
const { errorResponse } = require('../utils/common'); 
const AppError = require('../utils/errors/app.error');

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

module.exports = {
    validateSignupRequest,
    validateSigninRequest
}