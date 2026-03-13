const express = require("express");
const bodyParser = require("body-parser");
const fs = require("fs");

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));

let storedName = "";


app.get("/", (req, res) => {
    res.sendFile(__dirname + "/views/index.html");
});

app.post("/submit", (req, res) => {
    storedName = req.body.username;

    res.redirect("/greet");
});

app.get("/greet", (req, res) => {

    let html = `
        <html>
        <body>
            <h1>Hello, ${storedName}!</h1>
            <a href="/">Go Back</a>
        </body>
        </html>
    `;

    res.send(html);
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});