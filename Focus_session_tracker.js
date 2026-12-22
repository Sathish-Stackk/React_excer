import { useState, useEffect } from "react";

export default function FocusTracker() {
  const [time, setTime] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;

    const timer = setInterval(() => {
      setTime(t => {
        if (t <= 1) {
          setRunning(false);
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [running]);

  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  return (
    <div style={{ textAlign: "center", padding: 30 }}>
      <h2>Focus Session</h2>

      <h1>
        {String(minutes).padStart(2, "0")}:
        {String(seconds).padStart(2, "0")}
      </h1>

      <button onClick={() => setRunning(!running)}>
        {running ? "Pause" : "Start"}
      </button>

      <button onClick={() => {
        setRunning(false);
        setTime(25 * 60);
      }}>
        Reset
      </button>

      {time === 0 && <h3>🎉 Focus session completed!</h3>}
    </div>
  );
      }
