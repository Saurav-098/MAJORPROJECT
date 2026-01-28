class ExpressError extends Error {
    constructor(statusCode, message) {
       super(message);
       this.statusCode = statusCode;
       this.messsage = message;
    }
}

module.exports = ExpressError;