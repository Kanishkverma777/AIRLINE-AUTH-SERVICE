const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { serverConfig } = require('../../config');

// comparing the plain password with the encrypted password
function checkPassword(plainPassword, encryptedPassword) {
    try {

       return bcrypt.compareSync(plainPassword, encryptedPassword);

    } catch (error) {
        console.error('Error checking password:', error);
        throw error; 
    }
}

// creating a jwt token for the user
function createToken(input) {
    try{

        return jwt.sign(input , serverConfig.JWT_SECRET, { expiresIn: serverConfig.EXPIRES_IN });

    }catch(error){

        console.error('Error creating token:', error);
        throw error;
    }
}

// verifying the jwt token for the user
function verifyToken(token) {
    try {
        return jwt.verify(token, serverConfig.JWT_SECRET);
    } catch (error) {
        console.error('Error verifying token:', error);
        throw error;
    }
}

module.exports = {
    checkPassword,
    createToken,
    verifyToken
}