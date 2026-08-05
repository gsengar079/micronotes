import { useEffect, useState } from "react";

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // Fetch notes from backend
  const fetchNotes = async () => {
    const response = await fetch("http://localhost:5000/api/notes");
    const data = await response.json();
    setNotes(data);
  };

  // Load notes when page opens
  useEffect(() => {
    fetchNotes();
  }, []);

  // Add new note
  const addNote = async () => {
    if (title === "" || content === "") {
      alert("Please fill all fields");
      return;
    }

    await fetch("http://localhost:5000/api/notes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title,
        content,
      }),
    });

    setTitle("");
    setContent("");

    fetchNotes();
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>MicroNotes</h1>

      <input
        type="text"
        placeholder="Enter Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{
          width: "300px",
          padding: "10px",
          marginBottom: "10px",
        }}
      />

      <br />

      <textarea
        placeholder="Enter Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows="5"
        cols="40"
      />

      <br />
      <br />

      <button onClick={addNote}>
        Add Note
      </button>

      <hr />

      <h2>All Notes</h2>

      {notes.length === 0 ? (
        <p>No Notes Yet</p>
      ) : (
        notes.map((note) => (
          <div
            key={note.id}
            style={{
              border: "1px solid gray",
              padding: "10px",
              marginBottom: "10px",
            }}
          >
            <h3>{note.title}</h3>

            <p>{note.content}</p>

            <small>
              {new Date(note.createdAt).toLocaleString()}
            </small>
          </div>
        ))
      )}
    </div>
  );
}

export default App;