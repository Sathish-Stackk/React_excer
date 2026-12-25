
import React, { useState } from "react";

function MarkdownPreview() {
  const [text, setText] = useState("# Hello React");

  const formatText = (value) =>
    value.split("\n").map((line, index) => {
      if (line.startsWith("# "))
        return <h1 key={index}>{line.slice(2)}</h1>;

      if (line.startsWith("## "))
        return <h2 key={index}>{line.slice(3)}</h2>;

      if (line.startsWith("- "))
        return <p key={index}>• {line.slice(2)}</p>;

      return <p key={index}>{line}</p>;
    });

  return (
    <div>
      <h2>Markdown Previewer</h2>

      <textarea
        rows="7"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write something..."
      />

      <h3>Live Preview</h3>
      <div>{formatText(text)}</div>
    </div>
  );
}

export default MarkdownPreview;
