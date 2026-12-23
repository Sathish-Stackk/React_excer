
import React, { useState } from "react";

function CharacterCounter() {
  const [text, setText] = useState("");

  const frequency = [...text.toLowerCase()].reduce(
    (result, char) => {
      if (char !== " ") {
        result[char] = (result[char] || 0) + 1;
      }
      return result;
    }, {}
  );

  return (
    <div>
      <h2>Character Frequency</h2>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter any text..."
      />

      <p>Total Characters: {text.length}</p>

      {Object.entries(frequency).map(([char, count]) => (
        <p key={char}>
          {char}: {count}
        </p>
      ))}
    </div>
  );
}

export default CharacterCounter;
