const errorHandler = (error,req,res,next) => {
    res.json({
        message: error.message,
        stack: error.stack,
    },)
}

module.exports = errorHandler