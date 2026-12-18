const express = require("express");
const bcrypt = require("bcrypt");
const db = require("./db");
const router = express.Router();

router.post("/register", async (req, res) => {
    const { firstName, lastName, age, gender, phone, email, password } = req.body;
    if (!firstName || !lastName || !age || !gender || !phone || !email || !password) {
        return res.status(400).send("All fields are required");
    }
    if (!Number.isInteger(Number(age)) || Number(age) <= 0) {
        return res.status(400).send("Invalid age");
    }
    if (!["Male", "Female", "Other"].includes(gender)) {
        return res.status(400).send("Invalid gender");
    }
    if (!/^[0-9]{10}$/.test(phone)) {
        return res.status(400).send("Invalid phone number");
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).send("Invalid email");
    }
    if (password.length < 8) {
        return res.status(400).send("Password must contain at least 8 characters");
    }
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const sql = "INSERT INTO employees (firstName, lastName, age, gender, phone, email, password) VALUES (?, ?, ?, ?, ?, ?, ?)";
        db.query(sql, [firstName, lastName, age, gender, phone, email, hashedPassword], (err, result) => {
            if (err) {
                if (err.code === "ER_DUP_ENTRY") {
                    return res.status(409).send("Email already exists");
                }
                return res.status(500).send("Registration failed");
            }
            res.status(201).send("Employee registered successfully");
        });
    } catch (error) {
        res.status(500).send("Server error");
    }
});

module.exports = router;
