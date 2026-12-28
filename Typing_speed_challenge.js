import React, { useState } from "react";

function TypingChallenge() {
  const sentence = "React makes frontend development powerful.";

  const [input, setInput] = useState("");
  const [start, setStart] = useState(null);
  const [result, setResult] = useState("");

  const handleTyping = (e) => {
    const value = e.target.value;

    if (!start) setStart(Date.now());

    setInput(value);

    if (value === sentence) {
      const time = (Date.now() - (start || Date.now())) / 1000;
      const wpm = Math.round((sentence.split(" ").length / time) * 60);
      setResult(`Your speed: ${wpm} WPM`);
    }
  };

  return (
    <div>
      <h2>Typing Speed Challenge</h2>

      <p>{sentence}</p>

      <input
        value={input}
        onChange={handleTyping}
        placeholder="Type the sentence..."
        disabled={result !== ""}
      />

      <p>Characters typed: {input.length}</p>
      <h3>{result}</h3>

      <button onClick={() => {
        setInput("");
        setStart(null);
        setResult("");
      }}>
        Restart
      </button>
    </div>
  );
}

export default TypingChallenge;
