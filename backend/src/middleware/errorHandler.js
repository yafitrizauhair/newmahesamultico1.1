
function errorHandler(err, req, res, next) {
    console.error("Server Error:", err.message);

    if (res.headersSent) {
        return next(err);
    }

    const statusCode = err.statusCode || err.status || 500;

    return res.status(statusCode).json({
        status: "error",
        message: statusCode >= 500
            ? "Terjadi kesalahan pada server"
            : err.message || "Permintaan tidak dapat diproses"
    });
}

module.exports = errorHandler;
