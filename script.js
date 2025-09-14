    function convertTemperature() {
      let temp = parseFloat(document.getElementById("temperature").value);
      let from = document.getElementById("unitFrom").value;
      let to = document.getElementById("unitTo").value;
      let result = document.getElementById("result");

      if (isNaN(temp)) {
        result.innerHTML = "Please enter a valid number!";
        return;
      }

      let converted;

      // Celsius to others
      if (from === "Celsius") {
        if (to === "Fahrenheit") {
          converted = (temp * 9/5) + 32;
        } else if (to === "Kelvin") {
          converted = temp + 273.15;
        } else {
          converted = temp;
        }
      }

      // Fahrenheit to others
      else if (from === "Fahrenheit") {
        if (to === "Celsius") {
          converted = (temp - 32) * 5/9;
        } else if (to === "Kelvin") {
          converted = (temp - 32) * 5/9 + 273.15;
        } else {
          converted = temp;
        }
      }

      // Kelvin to others
      else if (from === "Kelvin") {
        if (to === "Celsius") {
          converted = temp - 273.15;
        } else if (to === "Fahrenheit") {
          converted = (temp - 273.15) * 9/5 + 32;
        } else {
          converted = temp;
        }
      }

      result.innerHTML =` ${temp}° ${from} = ${converted.toFixed(2)}° ${to}`;
    }