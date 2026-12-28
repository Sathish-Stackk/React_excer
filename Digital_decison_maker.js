import React, { useState } from "react";

function DecisionMaker() {
  const [options, setOptions] = useState("");
  const [result, setResult] = useState("");

  const decide = () => {
    const choices = options
      .split(",")
      .map(item => item.trim())
      .filter(Boolean);

    if (choices.length < 2) {
      setResult("Enter at least two options!");
      return;
    }

    const random = Math.floor(Math.random() * choices.length);
    setResult(choices[random]);
  };

  return (
    <div>
      <h2>Digital Decision Maker</h2>

      <input
        value={options}
        onChange={e => setOptions(e.target.value)}
        placeholder="Tea, Coffee, Juice..."
      />

      <button onClick={decide}>Make Decision</button>

      <h3>Result: {result}</h3>
    </div>
  );
}

export default DecisionMaker;
