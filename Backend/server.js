const express = require("express");
const cors = require("cors");
const db = require("./db");
const app = express();

app.use(cors());
app.use(express.json());

const registerRoute = require("./register");
const loginRoute = require("./login");
const profileRoute = require("./profile");

app.use("/api", registerRoute);
app.use("/api", loginRoute);
app.use("/api", profileRoute);

app.get("/", (req, res) => {
    res.send("Employee Management System Backend is Running");
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});

