function convertTemperature() {

    let degrees = document.getElementById("degrees").value;

    let type = document.getElementById("type").value;

    let result = document.getElementById("result");

    // Validation
    if (degrees === "") {
        result.innerHTML = "Please enter a number";
        return;
    }

    degrees = Number(degrees);

    let converted;

    // Fahrenheit to Celsius
    if (type === "fahrenheit") {

        converted = (degrees - 32) * 5 / 9;

        result.innerHTML = converted.toFixed(2) + " °C";
    }

    // Celsius to Fahrenheit
    else if (type === "celsius") {

        converted = (degrees * 9 / 5) + 32;

        result.innerHTML = converted.toFixed(2) + " °F";
    }

    // Kelvin to Celsius
    else if (type === "kelvin") {

        converted = degrees - 273.15;

        result.innerHTML = converted.toFixed(2) + " °C";
    }
}