
import React, { useState } from "react";

const words = ["javascript", "developer", "computer", "react"];

function WordScramble() {
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [message, setMessage] = useState("");

  const scramble = word =>
    word.split("").sort(() => Math.random() - 0.5).join("");

  const [scrambled, setScrambled] = useState(
    scramble(words[0])
  );

  const checkAnswer = () => {
    setMessage(
      answer.toLowerCase().trim() === words[index]
        ? "Correct answer!"
        : "Try again!"
    );
  };

  const nextWord = () => {
    const next = (index + 1) % words.length;
    setIndex(next);
    setScrambled(scramble(words[next]));
    setAnswer("");
    setMessage("");
  };

  return (
    <div>
      <h2>Word Scramble</h2>
      <h1>{scrambled}</h1>

      <input
        value={answer}
        onChange={e => setAnswer(e.target.value)}
        placeholder="Guess the word"
      />

      <button onClick={checkAnswer}>Check</button>
      <button onClick={nextWord}>Next Word</button>

      <p>{message}</p>
    </div>
  );
}

export default WordScramble;
