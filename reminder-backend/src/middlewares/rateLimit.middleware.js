const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
    windowMs: 1 * 60 * 1000, // 1 min
    max: 10, // max 10 requests
    message: "Too many requests, try again later"
});

module.exports = limiter;