import { useState, useEffect } from "react";

export default function NetworkMonitor() {
  const [online, setOnline] = useState(navigator.onLine);

  useEffect(() => {
    const connected = () => setOnline(true);
    const disconnected = () => setOnline(false);

    window.addEventListener("online", connected);
    window.addEventListener("offline", disconnected);

    return () => {
      window.removeEventListener("online", connected);
      window.removeEventListener("offline", disconnected);
    };
  }, []);

  return (
    <div style={{ textAlign: "center", padding: 30 }}>
      <h2>Internet Monitor</h2>
      <h1 style={{ color: online ? "green" : "red" }}>
        {online ? "🟢 Connected" : "🔴 Disconnected"}
      </h1>
      <p>
        {online
          ? "Your device is connected to a network."
          : "Your device is offline."}
      </p>
    </div>
  );
}
