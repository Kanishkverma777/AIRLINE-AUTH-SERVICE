const { StatusCodes } = require('http-status-codes');
const { errorResponse } = require('../utils/common'); 
const AppError = require('../utils/errors/app.error');
const UserService = require('../services/user.service');

// for signup request validation
function validateSignupRequest(req, res, next) {
    
    if( !req.body?.name ){
        return res
                .status(StatusCodes.BAD_REQUEST)
                .json({
                    ...errorResponse,
                    message: 'Something went wrong while creating the user',
                    error: new AppError(['name not found in the incoming request'], StatusCodes.BAD_REQUEST),
                });
    }

    if( !req.body?.email ){
        return res
                .status(StatusCodes.BAD_REQUEST)
                .json({
                    ...errorResponse,
                    message: 'Something went wrong while creating the user',
                    error: new AppError(['email not found in the incoming request'], StatusCodes.BAD_REQUEST),
                });
    }

    if( !req.body?.password ){
        return res
                .status(StatusCodes.BAD_REQUEST)
                .json({
                    ...errorResponse,
                    message: 'Something went wrong while creating the user',
                    error: new AppError(['password not found in the incoming request'], StatusCodes.BAD_REQUEST),
                });
    }
    
    next();
}

// for signin request validation
function validateSigninRequest(req, res, next) {
    
    if( !req.body?.email ){
        return res
                .status(StatusCodes.BAD_REQUEST)
                .json({
                    ...errorResponse,
                    message: 'Something went wrong while signing in the user',
                    error: new AppError(['email not found in the incoming request'], StatusCodes.BAD_REQUEST),
                });
    }

    if( !req.body?.password ){
        return res
                .status(StatusCodes.BAD_REQUEST)
                .json({
                    ...errorResponse,
                    message: 'Something went wrong while signing in the user',
                    error: new AppError(['password not found in the incoming request'], StatusCodes.BAD_REQUEST),
                });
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
                .status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR)
                .json({
                    ...errorResponse,
                    message: error.message || errorResponse.message,
                    error,
                });

    }
}

// for the authorization of the user for admin role

async function authorizeAdmin(req, res, next) {

    try {
        const response = await UserService.isAdmin(req.user);
        if(!response) {
            return res
                    .status(StatusCodes.FORBIDDEN)
                    .json({
                        success : false,
                        message : 'You are not authorized to access this API',
                        error : {},
                        data : {}
                    });
        }

        next();
    } catch(error) {
        return res
                .status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR)
                .json({
                    ...errorResponse,
                    message: error.message || errorResponse.message,
                    error,
                });
    }
}

module.exports = {
    validateSignupRequest,
    validateSigninRequest,
    authorizeAdmin,
    checkAuth
}