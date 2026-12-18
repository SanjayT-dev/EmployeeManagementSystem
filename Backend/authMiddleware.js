require("dotenv").config();

const jwt = require("jsonwebtoken");
function verifyToken(req, res, next) {
    const token = req.headers.authorization;
    if (!token) {
        return res.status(401).send("Access denied. No token provided.");
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.employeeId = decoded.id;
        next();
    } catch (error) {
        res.status(401).send("Invalid or expired token");
    }
}

module.exports = verifyToken;
