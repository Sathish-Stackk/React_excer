
import React, { useState, useEffect } from "react";

function ShortcutDetector() {
  const [shortcut, setShortcut] = useState("Press any key");

  useEffect(() => {
    const handleKey = (event) => {
      const keys = [];

      if (event.ctrlKey) keys.push("Ctrl");
      if (event.shiftKey) keys.push("Shift");
      if (event.altKey) keys.push("Alt");

      if (!["Control", "Shift", "Alt"].includes(event.key)) {
        keys.push(event.key.toUpperCase());
      }

      setShortcut(keys.join(" + "));
    };

    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("keydown", handleKey);
    };
  }, []);

  return (
    <div>
      <h2>Keyboard Shortcut Detector</h2>
      <h1>{shortcut}</h1>
      <p>Press Ctrl, Shift, Alt or any other key.</p>
    </div>
  );
}

export default ShortcutDetector;
