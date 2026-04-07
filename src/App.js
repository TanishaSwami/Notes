import React, { useState } from "react";
import notesData from "./data/notes.json";

function App() {
  const [notes, setNotes] = useState(notesData);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const addNote = () => {
    const newNote = {
      id: notes.length + 1,
      title: title,
      content: content,
      author: "user1"
    };

    setNotes([...notes, newNote]);
    setTitle("");
    setContent("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Notes App</h1>

      <input
        type="text"
        placeholder="Enter title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <br /><br />

      <input
        type="text"
        placeholder="Enter content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <br /><br />

      <button onClick={addNote}>Add Note</button>

      <hr />

      {notes.map((note) => (
        <div key={note.id}>
          <h3>{note.title}</h3>
          <p>{note.content}</p>
          <small>By: {note.author}</small>
        </div>
      ))}
    </div>
  );
}

export default App;