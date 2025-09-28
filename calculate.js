function convertWeight(value, fromUnit, toUnit) {
    const weightFactors = {
        milligram: 0.001,
        gram: 1,
        kilogram: 1000,
        ounce: 28.3495,
        pound: 453.592,
    };
    const result =
        (parseFloat(value) * weightFactors[fromUnit]) / weightFactors[toUnit];
    return { result: `Result: ${value} ${fromUnit} = ${result} ${toUnit}` };
}

module.exports = convertWeight;
