
import React, { useState, useRef } from "react";

function ReactionTester() {
  const [status, setStatus] = useState("waiting");
  const [result, setResult] = useState(null);
  const startTime = useRef(0);
  const timeout = useRef(null);

  const startGame = () => {
    clearTimeout(timeout.current);
    setResult(null);
    setStatus("ready");

    const delay = Math.random() * 3000 + 2000;

    timeout.current = setTimeout(() => {
      startTime.current = Date.now();
      setStatus("go");
    }, delay);
  };

  const react = () => {
    if (status === "ready") {
      clearTimeout(timeout.current);
      setStatus("tooSoon");
    } else if (status === "go") {
      setResult(Date.now() - startTime.current);
      setStatus("finished");
    }
  };

  return (
    <div>
      <h2>Reaction Time Tester</h2>

      <div
        onClick={react}
        style={{
          padding: 50,
          background: status === "go" ? "green" : "gray",
          color: "white",
          cursor: "pointer"
        }}
      >
        {status === "ready" ? "Wait for green..." :
         status === "go" ? "CLICK NOW!" :
         status === "tooSoon" ? "Too Early!" :
         status === "finished" ? "Completed!" :
         "Press Start"}
      </div>

      {result !== null && <h3>{result} ms</h3>}

      <button onClick={startGame}>Start Game</button>
    </div>
  );
}

export default ReactionTester;
