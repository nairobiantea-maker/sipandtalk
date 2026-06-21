const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const session = require("express-session");

const Visit = require("./models/Visit");
const Submission = require("./models/Submission");

const app = express();

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/sipandtalk")
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log("MongoDB Error:", err);
});

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
    session({
        secret: "sipandtalk-secret",
        resave: false,
        saveUninitialized: false
    })
);

// Visitor Counter
app.use(async (req, res, next) => {

    try {

        if (
            req.path === "/" ||
            req.path === "/tea"
        ) {

            await Visit.create({
                ip: req.ip
            });

        }

    } catch (err) {}

    next();

});

// Static Files
app.use(express.static(path.join(__dirname, "public")));

app.use(
    "/uploads",
    express.static(
        path.join(__dirname, "public/uploads")
    )
);

// Home Page
app.get("/", (req, res) => {

    res.sendFile(
        path.join(__dirname, "views", "index.html")
    );

});

// Tea Page
app.get("/tea", (req, res) => {

    res.sendFile(
        path.join(__dirname, "views", "tea.html")
    );

});

// Login Page
app.get("/login", (req, res) => {

    res.sendFile(
        path.join(__dirname, "views", "login.html")
    );

});

// Login Submit
app.post("/login", (req, res) => {

    const { username, password } = req.body;

    if (
        username === "admin" &&
        password === "sipandtalk123"
    ) {

        req.session.admin = true;

        return res.redirect("/admin");

    }

    res.send(`
        <h2>Wrong Login Details</h2>
        <a href="/login">Try Again</a>
    `);

});

// Protected Admin Page
app.get("/admin", (req, res) => {

    if (!req.session.admin) {
        return res.redirect("/login");
    }

    res.sendFile(
        path.join(__dirname, "views", "admin.html")
    );

});

// Logout
app.get("/logout", (req, res) => {

    req.session.destroy(() => {

        res.redirect("/login");

    });

});

// Analytics API
app.get("/api/analytics", async (req, res) => {

    try {

        const visits =
        await Visit.countDocuments();

        const tea =
        await Submission.countDocuments();

        res.json({
            visits,
            tea
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

});

// API Routes
const submissionsRoute =
require("./routes/submissions");

app.use(
    "/api/submissions",
    submissionsRoute
);

// Start Server
const PORT = 5000;

app.listen(PORT, () => {

    console.log(
        `Server running on port ${PORT}`
    );

});