const express = require("express");
const app = express();
const port = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.set("view engine", "ejs");

// Conversion functions
function convertLength(value, fromUnit, toUnit) {
    const lengthFactors = {
        millimeter: 0.001,
        centimeter: 0.01,
        meter: 1,
        kilometer: 1000,
        inch: 0.0254,
        foot: 0.3048,
        yard: 0.9144,
        mile: 1609.34,
    };
    const valueInMeters = value * lengthFactors[fromUnit];
    return valueInMeters / lengthFactors[toUnit];
}

function convertWeight(value, fromUnit, toUnit) {
    const weightFactors = {
        milligram: 0.001,
        gram: 1,
        kilogram: 1000,
        ounce: 28.3495,
        pound: 453.592,
    };
    const valueInGrams = value * weightFactors[fromUnit];
    return valueInGrams / weightFactors[toUnit];
}

function convertTemperature(value, fromUnit, toUnit) {
    if (fromUnit === toUnit) return value;
    if (fromUnit === "celsius") {
        if (toUnit === "fahrenheit") return (value * 9) / 5 + 32;
        if (toUnit === "kelvin") return value + 273.15;
    }
    if (fromUnit === "fahrenheit") {
        if (toUnit === "celsius") return ((value - 32) * 5) / 9;
        if (toUnit === "kelvin") return ((value - 32) * 5) / 9 + 273.15;
    }
    if (fromUnit === "kelvin") {
        if (toUnit === "celsius") return value - 273.15;
        if (toUnit === "fahrenheit") return ((value - 273.15) * 9) / 5 + 32;
    }
    return value;
}

// Routes
app.get("/", (req, res) => {
    res.redirect("/length");
});

app.get("/length", (req, res) => {
    res.render("length", { result: null });
});

app.post("/length", (req, res) => {
    const { value, fromUnit, toUnit } = req.body;
    const result = convertLength(parseFloat(value), fromUnit, toUnit);
    res.render("length", {
        result: `Result: ${value} ${fromUnit} = ${result.toFixed(2)} ${toUnit}`,
    });
});

app.get("/weight", (req, res) => {
    res.render("weight", { result: null });
});

app.post("/weight", (req, res) => {
    const { value, fromUnit, toUnit } = req.body;
    const result = convertWeight(parseFloat(value), fromUnit, toUnit);
    res.render("weight", {
        result: `Result: ${value} ${fromUnit} = ${result.toFixed(2)} ${toUnit}`,
    });
});

app.get("/temperature", (req, res) => {
    res.render("temperature", { result: null });
});

app.post("/temperature", (req, res) => {
    const { value, fromUnit, toUnit } = req.body;
    console.log(req.body);
    const result = convertTemperature(parseFloat(value), fromUnit, toUnit);
    res.render("temperature", {
        result: `Result: ${value} ${fromUnit} = ${result.toFixed(2)} ${toUnit}`,
    });
});

// Start server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
