
import React, { useState, useEffect } from "react";

function ConnectionMonitor() {
  const [online, setOnline] = useState(
    navigator.onLine
  );

  useEffect(() => {
    const handleOnline = () => setOnline(true);
    const handleOffline = () => setOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return (
    <div>
      <h2>Internet Connection Monitor</h2>

      <h1 style={{
        color: online ? "green" : "red"
      }}>
        {online ? "🟢 Connected" : "🔴 Disconnected"}
      </h1>

      <p>
        {online
          ? "Your device is online."
          : "Please check your internet connection."}
      </p>
    </div>
  );
}

export default ConnectionMonitor;
