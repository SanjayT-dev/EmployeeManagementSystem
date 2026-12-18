const express = require("express");
const db = require("./db");
const verifyToken = require("./authMiddleware");
const router = express.Router();

router.get("/profile", verifyToken, (req, res) => {
    const sql = "SELECT id, firstName, lastName, age, gender, phone, email FROM employees WHERE id = ?";
    db.query(sql, [req.employeeId], (err, result) => {
        if (err) {
            return res.status(500).send("Server error");
        }
        if (result.length === 0) {
            return res.status(404).send("Employee not found");
        }
        res.json(result[0]);
    });
});

module.exports = router;
