
import React, { useState } from "react";

const emojis = ["🍎", "🚀", "🐱", "⚽", "🌈", "🎯"];

function MemoryGame() {
  const [cards, setCards] = useState(() =>
    [...emojis, ...emojis]
      .sort(() => Math.random() - 0.5)
      .map((emoji, id) => ({ id, emoji }))
  );

  const [selected, setSelected] = useState([]);
  const [matched, setMatched] = useState([]);

  const flipCard = (card) => {
    if (
      selected.length === 2 ||
      selected.includes(card.id) ||
      matched.includes(card.emoji)
    ) return;

    const next = [...selected, card.id];
    setSelected(next);

    if (next.length === 2) {
      const first = cards.find(c => c.id === next[0]);
      if (first.emoji === card.emoji) {
        setMatched(prev => [...prev, card.emoji]);
        setSelected([]);
      } else {
        setTimeout(() => setSelected([]), 800);
      }
    }
  };

  const restart = () => {
    setCards([...emojis, ...emojis]
      .sort(() => Math.random() - 0.5)
      .map((emoji, id) => ({ id, emoji })));
    setSelected([]);
    setMatched([]);
  };

  return (
    <div>
      <h2>Memory Matching Game</h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 60px)",
        gap: 10
      }}>
        {cards.map(card => {
          const visible =
            selected.includes(card.id) ||
            matched.includes(card.emoji);

          return (
            <button
              key={card.id}
              onClick={() => flipCard(card)}
              style={{ height: 60, fontSize: 25 }}
            >
              {visible ? card.emoji : "❓"}
            </button>
          );
        })}
      </div>

      <p>Matched: {matched.length}/{emojis.length}</p>

      {matched.length === emojis.length && <h3>You Won! 🎉</h3>}

      <button onClick={restart}>Restart Game</button>
    </div>
  );
}

export default MemoryGame;
