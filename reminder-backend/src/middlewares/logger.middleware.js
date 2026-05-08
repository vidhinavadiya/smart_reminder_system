// const logger = require('../utils/logger.util');

// const requestLogger = (req, res, next) => {
//     logger.info({
//         method: req.method,
//         url: req.url,
//         time: new Date().toISOString()
//     });
//     next();
// };

// const errorHandler = (err, req, res, next) => {
//     logger.error(err.message);

//     res.status(500).json({
//         message: "Internal Server Error"
//     });
// };


// module.exports = requestLogger;


const logger = require('../utils/logger.util');

// Request Logger Middleware
const requestLogger = (req, res, next) => {
    logger.info({
        method: req.method,
        url: req.url,
        time: new Date().toISOString()
    });

    next();
};

// Error Handler Middleware
const errorHandler = (err, req, res, next) => {
    logger.error({
        message: err.message,
        stack: err.stack,
        time: new Date().toISOString()
    });

    res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });
};

module.exports = {
    requestLogger,
    errorHandler
};