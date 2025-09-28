const express = require("express");
const convertWeight = require("./calculate");

const app = express();

app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set("views", "views");
app.set("view engine", "ejs");

app.get("/", (req, res) => {
    res.redirect("/weight");
});

app.get("/weight", (req, res) => {
    res.render("weight", { result: null });
});

app.post("/weight", (req, res) => {
    const { value, fromUnit, toUnit } = req.body;
    const result = convertWeight(value, fromUnit, toUnit);
    res.json(result);
});

module.exports = app;
