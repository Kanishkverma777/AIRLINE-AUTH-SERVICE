const { StatusCodes } = require('http-status-codes');

const info = (req, res) => {
    return res.status(StatusCodes.OK).json({
        success: true,
        message: "Welcome to the AIRLINE AUTH SERVICE API",
        error: {},
        data: {}
    });
};

module.exports = {
    info
};