
import React, { useState } from "react";

function BMICalculator() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");

  const bmi =
    weight > 0 && height > 0
      ? (Number(weight) / ((Number(height) / 100) ** 2)).toFixed(1)
      : null;

  const category = bmi === null ? "" :
    bmi < 18.5 ? "Underweight" :
    bmi < 25 ? "Normal weight" :
    bmi < 30 ? "Overweight" : "Obesity";

  return (
    <div>
      <h2>BMI Calculator</h2>

      <input
        type="number"
        placeholder="Weight (kg)"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
      />

      <input
        type="number"
        placeholder="Height (cm)"
        value={height}
        onChange={(e) => setHeight(e.target.value)}
      />

      {bmi && (
        <>
          <h3>Your BMI: {bmi}</h3>
          <p>Category: {category}</p>
        </>
      )}
    </div>
  );
}

export default BMICalculator;
