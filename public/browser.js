document.getElementById("convertor-form").addEventListener("submit", (e) => {
    const inputField = document.getElementById("value");
    const fromUnitField = document.getElementById("fromUnit");
    const toUnitField = document.getElementById("toUnit");
    e.preventDefault();
    if (inputField) {
        axios
            .post("/weight", {
                value: inputField.value,
                fromUnit: fromUnitField.value,
                toUnit: toUnitField.value,
            })
            .then((response) => {
                // document.querySelector(".result").innerHTML =
                alert(response.data.result);
                inputField.value = "";
                fromUnitField.value = "milligram";
                toUnitField.value = "milligram";
            })
            .catch((err) => {
                alert(err);
            });
    }
});
