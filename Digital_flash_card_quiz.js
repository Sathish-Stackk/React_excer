
import React, { useState } from "react";

function FlashcardQuiz() {
  const cards = [
    { q: "What is JSX?", a: "JavaScript XML" },
    { q: "What is useState?", a: "A React state hook" },
    { q: "What is a component?", a: "Reusable UI building block" },
    { q: "What is useEffect?", a: "A hook for side effects" }
  ];

  const [index, setIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const nextCard = () => {
    setIndex((prev) => (prev + 1) % cards.length);
    setShowAnswer(false);
  };

  return (
    <div>
      <h2>React Flashcards</h2>
      <h3>{cards[index].q}</h3>

      {showAnswer && <p>{cards[index].a}</p>}

      <button onClick={() => setShowAnswer(!showAnswer)}>
        {showAnswer ? "Hide Answer" : "Show Answer"}
      </button>

      <button onClick={nextCard}>Next Card</button>

      <p>Card {index + 1} of {cards.length}</p>
    </div>
  );
}

export default FlashcardQuiz;
