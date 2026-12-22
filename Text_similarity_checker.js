import { useState } from "react";

export default function TextCompare() {
  const [first, setFirst] = useState("");
  const [second, setSecond] = useState("");

  const getWords = text =>
    new Set(text.toLowerCase().match(/\b\w+\b/g) || []);

  const a = getWords(first);
  const b = getWords(second);

  const common = [...a].filter(word => b.has(word));

  const similarity = a.size + b.size === 0
    ? 0
    : Math.round((2 * common.length / (a.size + b.size)) * 100);

  return (
    <div style={{ padding: 20 }}>
      <h2>Text Similarity Checker</h2>

      <textarea
        placeholder="Enter first text"
        value={first}
        onChange={e => setFirst(e.target.value)}
      />

      <textarea
        placeholder="Enter second text"
        value={second}
        onChange={e => setSecond(e.target.value)}
      />

      <h3>Similarity: {similarity}%</h3>
      <p>Matching words: {common.join(", ") || "None"}</p>
    </div>
  );
}
