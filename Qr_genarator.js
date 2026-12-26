npm install qrcode.react
import React, { useState } from "react";
import { QRCodeSVG } from "qrcode.react";

function QRGenerator() {
  const [text, setText] = useState("");

  return (
    <div>
      <h2>QR Code Generator</h2>

      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Enter text or URL"
      />

      {text.trim() && (
        <div>
          <QRCodeSVG value={text} size={180} />
          <p>Scan your QR code!</p>
        </div>
      )}
    </div>
  );
}

export default QRGenerator;
