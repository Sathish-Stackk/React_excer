
import React, { useState, useEffect } from "react";

function PomodoroTracker() {
  const [seconds, setSeconds] = useState(1500);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;

    const timer = setInterval(() => {
      setSeconds(prev => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [running]);

  const reset = () => {
    setRunning(false);
    setSeconds(1500);
  };

  return (
    <div>
      <h2>Pomodoro Focus Tracker</h2>
      <h1>
        {Math.floor(seconds / 60)}:
        {String(seconds % 60).padStart(2, "0")}
      </h1>

      <button onClick={() => setRunning(true)}>Start</button>
      <button onClick={() => setRunning(false)}>Pause</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default PomodoroTracker;
