
import React, { useState } from "react";

function ColorPalette() {
  const [colors, setColors] = useState([]);

  const generate = () => {
    const newColors = Array.from({ length: 5 }, () =>
      "#" + Math.floor(Math.random() * 16777215)
        .toString(16).padStart(6, "0")
    );
    setColors(newColors);
  };

  return (
    <div>
      <h2>Color Palette Generator</h2>
      <button onClick={generate}>Generate Colors</button>

      <div style={{ display: "flex", gap: 10 }}>
        {colors.map((color, index) => (
          <div key={index}
            style={{
              background: color,
              width: 80,
              height: 100,
              padding: 5,
              color: "#fff"
            }}>
            {color}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ColorPalette;
