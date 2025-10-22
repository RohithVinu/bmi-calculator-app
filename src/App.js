import React, { useState } from "react";
import "./App.css";

function App() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState("");
  const [status, setStatus] = useState("");
  const [colorClass, setColorClass] = useState("");

  const calculateBMI = () => {
    if (!height || !weight) {
      alert("Please enter both height and weight!");
      return;
    }

    const h = parseFloat(height);
    const w = parseFloat(weight);

    if (h <= 0 || w <= 0 || isNaN(h) || isNaN(w)) {
      alert("Height and weight must be positive numbers!");
      return;
    }

    // ✅ Correct BMI formula
    const bmiValue = w / ((h / 100) * (h / 100));
    const rounded = bmiValue.toFixed(2);
    setBmi(rounded);

    // ✅ BMI Category
    if (bmiValue < 18.5) {
      setStatus("Underweight");
      setColorClass("blue");
    } else if (bmiValue >= 18.5 && bmiValue <= 24.9) {
      setStatus("Normal weight");
      setColorClass("green");
    } else if (bmiValue >= 25 && bmiValue <= 29.9) {
      setStatus("Overweight");
      setColorClass("orange");
    } else {
      setStatus("Obese");
      setColorClass("red");
    }
  };

  const reset = () => {
    setHeight("");
    setWeight("");
    setBmi("");
    setStatus("");
    setColorClass("");
  };

  return (
    <div className="main-container">
      <div className="card">
        <h1 className="title">💪 BMI Calculator</h1>
        <p className="subtitle">
          Enter your height (cm) and weight (kg) to check your fitness level.
        </p>

        <div className="input-box">
          <label>Height (cm)</label>
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            placeholder="Enter height"
          />
        </div>

        <div className="input-box">
          <label>Weight (kg)</label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="Enter weight"
          />
        </div>

        <div className="button-group">
          <button className="btn-calc" onClick={calculateBMI}>
            Calculate BMI
          </button>
          <button className="btn-reset" onClick={reset}>
            Reset
          </button>
        </div>

        {/* ✅ Show results only when BMI is calculated */}
        {bmi !== "" && (
          <div className={`result-box ${colorClass}`}>
            <h2>Your BMI: {bmi}</h2>
            <h3>Status: {status}</h3>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
