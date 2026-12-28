import React, { useState } from "react";

function DigitalVault() {
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [vault, setVault] = useState([]);

  const saveNote = () => {
    if (!title.trim() || !note.trim()) return;

    setVault([
      ...vault,
      { id: Date.now(), title, note }
    ]);

    setTitle("");
    setNote("");
  };

  const deleteNote = (id) => {
    setVault(vault.filter(item => item.id !== id));
  };

  return (
    <div>
      <h2>Personal Digital Vault</h2>

      <input
        placeholder="Note title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Write something important..."
        value={note}
        onChange={e => setNote(e.target.value)}
      />

      <button onClick={saveNote}>Save Note</button>

      {vault.map(item => (
        <div key={item.id}>
          <h3>{item.title}</h3>
          <p>{item.note}</p>
          <button onClick={() => deleteNote(item.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default DigitalVault;
