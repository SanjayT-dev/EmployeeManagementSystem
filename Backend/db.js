const mysql = require("mysql2");
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Sanjay@2004",
    database: "employee_management",
    allowPublicKeyRetrieval: true
});
db.connect((err) => {
    if (err) {
        console.log("Database connection failed:", err);
    } else {
        console.log("MySQL Connected Successfully");
    }
});

module.exports = db;
