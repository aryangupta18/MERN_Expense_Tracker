const errorHandler = (error,req,res,next) => {
    const stcd = (res.statusCode === 200)? 500 : res.statusCode
    res.status(stcd)
    res.json({
        message: error.message,
        stack: error.stack,
    },)
}

module.exports = errorHandler