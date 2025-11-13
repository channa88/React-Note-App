import React, { useState, useEffect } from "react";
import { getData, saveData } from "../utils/storage";

const NotesList = () => {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    load();
  }, []);

  const load = () => {
    const all = getData("notes") || [];
    setNotes(all);
  };

  const handleDelete = (id) => {
    if (!confirm("Delete this note?")) return;
    const all = getData("notes") || [];
    const remaining = all.filter((n) => n.id !== id);
    saveData("notes", remaining);
    setNotes(remaining);
  };

  const handleEdit = (note) => {
    const newText = prompt("Edit note text", note.text);
    if (newText === null) return;
    const all = getData("notes") || [];
    const updated = all.map((n) =>
      n.id === note.id ? { ...n, text: newText } : n
    );
    saveData("notes", updated);
    setNotes(updated);
  };

  return (
    <div className="card">
      <h3>Your Notes</h3>
      {notes.length === 0 && <small>No notes yet</small>}
      {notes.map((n) => (
        <div key={n.id} className="note">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <strong>{n.title || "—"}</strong>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={() => handleEdit(n)}>Edit</button>
              <button onClick={() => handleDelete(n.id)}>Delete</button>
            </div>
          </div>
          <div style={{ marginTop: 8 }}>{n.text}</div>
          <div style={{ marginTop: 8 }}>
            <small>
              Shared with:{" "}
              {n.permissions && n.permissions.length > 0
                ? n.permissions.map((p) => `${p.name} (${p.access})`).join(", ")
                : "Only you"}
            </small>
          </div>
        </div>
      ))}
    </div>
  );
};

export default NotesList;
