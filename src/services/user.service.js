const { UserRepository , RoleRepository } = require('../repositories');
const AppError = require('../utils/errors/app.error');
const { StatusCodes } = require('http-status-codes');
const { Auth , enums } = require('../utils/common');

const userRepo = new UserRepository();
const roleRepo = new RoleRepository();

// To create a new user object in the database

async function createUser(data) {

    try {
        const user = await userRepo.create(data);
        const role = await roleRepo.getRoleByName(enums.USER_ROLES.CUSTOMER); // Assigning default role as CUSTOMER
        if (!role) {
            throw new AppError('Default customer role not found. Please run the role seeder.', StatusCodes.INTERNAL_SERVER_ERROR);
        }
        await user.addRole(role); // Adding the role to the user
        const { password, ...safeUser } = user.toJSON();
        return safeUser;

    } catch (error) {

        if (error instanceof AppError) {
            throw error;
        }
        if (error.name == 'SequelizeValidationError' || error.name == 'SequelizeUniqueConstraintError') {

            let explanation = [];
            error.errors.forEach((err) => {
                explanation.push(err.message);
            });

            throw new AppError(explanation, StatusCodes.BAD_REQUEST);
        }
        
        throw new AppError('Cannnot create a new user object', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

// to sign in a user with the help of email and password

async function signIn(data) {

    try {
        const user = await userRepo.getUserByEmail(data.email);

        if (!user) {
            throw new AppError('No user found with the given email', StatusCodes.NOT_FOUND);
        }

        const passwordMatch = await Auth.checkPassword(data.password, user.password);
        if (!passwordMatch) {
            throw new AppError('Invalid password', StatusCodes.UNAUTHORIZED);
        }

        const token = await Auth.createToken({ id: user.id, email: user.email });
        return token;

    } catch (error) {

        if (error instanceof AppError) {
            throw error;
        }
        throw new AppError('Cannot signIn the user due to an error', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

// verifying the jwt token for the user

async function isAutenticated(token) {

    try{

        if(!token) {
            throw new AppError('Missing JWT token', StatusCodes.BAD_REQUEST);
        }
        const response = await Auth.verifyToken(token);

        const user = await userRepo.get(response.id);
        if(!user) {
            throw new AppError('User is not found', StatusCodes.NOT_FOUND);
        }
        return user.id;

    }catch(error){

        if (error instanceof AppError) {
            throw error;
        }
       if(error.name == 'JsonWebTokenError') {
            throw new AppError('Invalid JWT token', StatusCodes.UNAUTHORIZED);
        }
        if(error.name == 'TokenExpiredError') {
            throw new AppError('JWT token has expired', StatusCodes.UNAUTHORIZED);
        }
        throw new AppError('Cannot verify the user due to an error', StatusCodes.INTERNAL_SERVER_ERROR);
    }

} 

async function addRoleToUser(data) {

    try{

        const user = await userRepo.get(data.id);
        if(!user) {
            throw new AppError('No user found to the given ID', StatusCodes.NOT_FOUND);
        }

        const role = await roleRepo.getRoleByName(data.role);
        if(!role) {
            throw new AppError('No role found to the given name', StatusCodes.NOT_FOUND);
        }

        const alreadyHasRole = await user.hasRole(role);
        if (alreadyHasRole) {
            throw new AppError('User already has this role', StatusCodes.CONFLICT);
        }

        await user.addRole(role);
        const { password, ...safeUser } = user.toJSON();
        return safeUser;
    }catch(error){

        if (error instanceof AppError) {
            throw error;
        }
        throw new AppError('Cannot add role to the user due to an error', StatusCodes.INTERNAL_SERVER_ERROR);

    }
}

// to check if the user is admin or not

async function isAdmin(id) {

    try{

        const user = await userRepo.get(id);
        if(!user) {
            throw new AppError('No user found to the given ID', StatusCodes.NOT_FOUND);
        }

        const adminRole = await roleRepo.getRoleByName(enums.USER_ROLES.ADMIN);
        if(!adminRole) {
            throw new AppError('No role found to the given name', StatusCodes.NOT_FOUND);
        }
        return user.hasRole(adminRole);

    }catch(error){

        if (error instanceof AppError) {
            throw error;
        }
        throw new AppError('Cannot check if the user is admin or not due to an error', StatusCodes.INTERNAL_SERVER_ERROR);

    }
       
}

module.exports = {
    createUser,
    signIn,
    isAutenticated,
    addRoleToUser,
    isAdmin
}