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

        return res
                .status(StatusCodes.CREATED)
                .json({ ...successResponse, data: user });

    } catch(error){ 

        return res
                .status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR)
                .json({ ...errorResponse, error });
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

        return res
                .status(StatusCodes.CREATED)
                .json({ ...successResponse, data: user });

    } catch(error){ 

        return res
                .status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR)
                .json({ ...errorResponse, error });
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

        return res
                .status(StatusCodes.CREATED)
                .json({ ...successResponse, data: user });

    } catch(error){ 

        return res
                .status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR)
                .json({ ...errorResponse, error });
    }  
}


module.exports = {
    createUser,
    signIn,
    addRoleToUser
}