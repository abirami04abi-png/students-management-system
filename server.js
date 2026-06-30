const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Global Middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Home Page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "pages", "home.html"));
});

// Students Page
app.get("/students", (req, res) => {
    res.sendFile(path.join(__dirname, "pages", "students.html"));
});

// Courses Page
app.get("/courses", (req, res) => {
    res.sendFile(path.join(__dirname, "pages", "courses.html"));
});

// Dashboard Redirect
app.get("/dashboard", (req, res) => {
    res.redirect("/");
});

// Custom 404 Page
app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, "pages", "404.html"));
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});