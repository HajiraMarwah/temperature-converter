import React, { useState } from "react";

const TemperatureConverter = () => {
  const [temperature, setTemperature] = useState("");
  const [fromUnit, setFromUnit] = useState("");
  const [toUnit, setToUnit] = useState("");
  const [result, setResult] = useState("");

  const handleConvert = () => {
    let tempCelsius;

    // Step 1: Convert input to Celsius
    switch (fromUnit) {
      case "Celsius":
        tempCelsius = parseFloat(temperature);
        break;
      case "Fahrenheit":
        tempCelsius = (parseFloat(temperature) - 32) * (5 / 9);
        break;
      case "Kelvin":
        tempCelsius = parseFloat(temperature) - 273.15;
        break;
      default:
        return;
    }

    // Step 2: Convert from Celsius to target unit
    let converted;
    switch (toUnit) {
      case "Celsius":
        converted = tempCelsius;
        break;
      case "Fahrenheit":
        converted = tempCelsius * (9 / 5) + 32;
        break;
      case "Kelvin":
        converted = tempCelsius + 273.15;
        break;
      default:
        return;
    }

    // Step 3: Round and display
    setResult(
      `${temperature} ${fromUnit} is ${converted.toFixed(2)} ${toUnit}`
    );
  };

  // Disable convert button if input is invalid
  const isDisabled =
    temperature === "" || fromUnit === "" || toUnit === "";

  return (
    <div style={{ maxWidth: "400px", margin: "20px auto", textAlign: "center" }}>
      <h2>Temperature Converter</h2>

      <input
        type="number"
        placeholder="Enter temperature"
        value={temperature}
        onChange={(e) => setTemperature(e.target.value)}
        style={{ padding: "5px", width: "80%", marginBottom: "10px" }}
      />

      <div style={{ marginBottom: "10px" }}>
        <select
          value={fromUnit}
          onChange={(e) => setFromUnit(e.target.value)}
          style={{ padding: "5px", marginRight: "10px" }}
        >
          <option value="">From Unit</option>
          <option value="Celsius">Celsius</option>
          <option value="Fahrenheit">Fahrenheit</option>
          <option value="Kelvin">Kelvin</option>
        </select>

        <select
          value={toUnit}
          onChange={(e) => setToUnit(e.target.value)}
          style={{ padding: "5px" }}
        >
          <option value="">To Unit</option>
          <option value="Celsius">Celsius</option>
          <option value="Fahrenheit">Fahrenheit</option>
          <option value="Kelvin">Kelvin</option>
        </select>
      </div>

      <button
        onClick={handleConvert}
        disabled={isDisabled}
        style={{
          padding: "5px 15px",
          cursor: isDisabled ? "not-allowed" : "pointer"
        }}
      >
        Convert
      </button>

      {result && <p style={{ marginTop: "20px", fontWeight: "bold" }}>{result}</p>}
    </div>
  );
};

export default TemperatureConverter;
