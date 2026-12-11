const { error } = require('winston');
const { UserService } = require('../services');
const { StatusCodes } = require('http-status-codes');
const { successResponse , errorResponse } = require ('../utils/common');

/**
 * POST : /users/signup
 * req-body : { name : kanishk , email : kanishk@example.com , password : 123456 }
 */

async function createUser(req, res) {

    try{ 

        const user = await UserService.createUser({
            name : req.body.name,
            email : req.body.email,
            password : req.body.password
        });

        successResponse.data = user;

        return res
                .status(StatusCodes.CREATED)
                .json( successResponse );

    } catch(error){ 

        errorResponse.error = error;
        return res
                .status(error.statusCode)
                .json( errorResponse );
    }  
}

/**
 * POST : /users/signin
 * req-body : { email : kanishk@example.com , password : 123456 }
 */

async function signIn(req, res) {

    try{ 

        const user = await UserService.signIn({
            email : req.body.email,
            password : req.body.password
        });

        successResponse.data = user;

        return res
                .status(StatusCodes.CREATED)
                .json( successResponse );

    } catch(error){ 

        errorResponse.error = error;
        return res
                .status(error.statusCode)
                .json( errorResponse );
    }  
}

/**
 * POST : /users/roles
 * req-body : { id : 1 , role : CUSTOMER }
 */

async function addRoleToUser(req, res) {

    try{ 

        const user = await UserService.addRoleToUser({
            id : req.body.id,
            role : req.body.role
        });

        successResponse.data = user;

        return res
                .status(StatusCodes.CREATED)
                .json( successResponse );

    } catch(error){ 

        errorResponse.error = error;
        return res
                .status(error.statusCode)
                .json( errorResponse );
    }  
}


module.exports = {
    createUser,
    signIn,
    addRoleToUser
}