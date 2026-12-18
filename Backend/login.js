require("dotenv").config();

const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const db = require("./db");
const router = express.Router();

router.post("/login", (req, res) => {
    const { email, password } = req.body;
    const sql = "SELECT * FROM employees WHERE email = ?";
    db.query(sql, [email], async (err, result) => {
        if (err) {
            return res.status(500).send("Server error");
        }
        if (result.length === 0) {
            return res.status(401).send("Invalid email or password");
        }
        const employee = result[0];
        const isMatch = await bcrypt.compare(password, employee.password);
        if (!isMatch) {
            return res.status(401).send("Invalid email or password");
        }
        const token = jwt.sign(
            { id: employee.id, email: employee.email },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );
        res.json({
            message: "Login successful",
            token: token
        });
    });
});

module.exports = router;
