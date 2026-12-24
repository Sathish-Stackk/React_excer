
import React, { useState, useEffect } from "react";

function BookmarkManager() {
  const [url, setUrl] = useState("");
  const [bookmarks, setBookmarks] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("bookmarks")
      ) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(
      "bookmarks",
      JSON.stringify(bookmarks)
    );
  }, [bookmarks]);

  const addBookmark = () => {
    if (!url.trim()) return;

    let formatted = url.trim();
    if (!/^https?:\/\//i.test(formatted)) {
      formatted = "https://" + formatted;
    }

    try {
      const parsed = new URL(formatted);
      if (!["http:", "https:"].includes(parsed.protocol)) return;

      setBookmarks([...bookmarks, parsed.href]);
      setUrl("");
    } catch {
      alert("Enter a valid URL");
    }
  };

  const removeBookmark = index => {
    setBookmarks(bookmarks.filter((_, i) => i !== index));
  };

  return (
    <div>
      <h2>Bookmark Manager</h2>

      <input
        value={url}
        onChange={e => setUrl(e.target.value)}
        placeholder="Enter website URL"
      />

      <button onClick={addBookmark}>Save</button>

      {bookmarks.map((link, index) => (
        <div key={index}>
          <a href={link} target="_blank" rel="noreferrer">
            {link}
          </a>
          <button onClick={() => removeBookmark(index)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default BookmarkManager;
