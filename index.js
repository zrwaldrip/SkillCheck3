// Import required modules
const express = require("express");
const session = require("express-session");
let path = require("path");
let bodyParser = require("body-parser")
// Initialize Express application
let app = express();

// Set EJS as the template engine for rendering views
app.set("view engine", "ejs");

// Set the port from environment variable or use default port 3000
const port = process.env.PORT || 3000;

// Configure session middleware
// Sessions allow the server to maintain user state across requests
app.use(
    session(
        {
    secret: process.env.SESSION_SECRET || 'fallback-secret-key', // Secret key for signing session cookies
    resave: false, // Don't save session if it wasn't modified
    saveUninitialized: false, // Don't create session until something is stored
        }
    )
);

app.get("/", (req, res) => {
    res.render("index");
});

app.get("/nextPage", (req, res) => {
    res.render("button");
});

app.listen(port, () => {
    console.log("Server is listening");
});