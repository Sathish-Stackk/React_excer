
import React, { useState } from "react";

function TextConverter() {
  const [text, setText] = useState("");

  const convert = (type) => {
    if (type === "upper") setText(text.toUpperCase());
    if (type === "lower") setText(text.toLowerCase());
    if (type === "title") {
      setText(
        text.toLowerCase().replace(/\b\w/g, char =>
          char.toUpperCase()
        )
      );
    }
    if (type === "reverse") {
      setText([...text].reverse().join(""));
    }
  };

  return (
    <div>
      <h2>Text Case Converter</h2>

      <textarea
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Enter your text..."
      />

      <div>
        <button onClick={() => convert("upper")}>UPPERCASE</button>
        <button onClick={() => convert("lower")}>lowercase</button>
        <button onClick={() => convert("title")}>Title Case</button>
        <button onClick={() => convert("reverse")}>Reverse</button>
      </div>

      <p>Characters: {text.length}</p>
      <p>Words: {text.trim() ? text.trim().split(/\s+/).length : 0}</p>
    </div>
  );
}

export default TextConverter;
