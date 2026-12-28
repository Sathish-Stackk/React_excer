import React, { useState, useEffect } from "react";

function FocusTimer() {
  const [seconds, setSeconds] = useState(1500);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running || seconds === 0) return;

    const timer = setInterval(() => {
      setSeconds(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [running, seconds]);

  const formatTime = () => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min}:${String(sec).padStart(2, "0")}`;
  };

  return (
    <div>
      <h2>Smart Focus Timer</h2>
      <h1>{formatTime()}</h1>

      <button onClick={() => setRunning(true)}>Start</button>
      <button onClick={() => setRunning(false)}>Pause</button>
      <button onClick={() => {
        setRunning(false);
        setSeconds(1500);
      }}>Reset</button>
    </div>
  );
}

export default FocusTimer;
