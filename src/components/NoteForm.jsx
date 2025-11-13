import React, { useState } from "react";
import { getData, saveData } from "../utils/storage";

const TEAM = [
  { id: 1, name: "Rohan" },
  { id: 2, name: "Priya" },
  { id: 3, name: "Alex" }
];

const NoteForm = ({ onSave }) => {
  const [note, setNote] = useState("");
  const [shareTo, setShareTo] = useState([]);

  const handleSave = () => {
    const allNotes = getData("notes") || [];
    const newNote = {
      id: Date.now(),
      text: note,
      permissions: shareTo
    };

    saveData("notes", [...allNotes, newNote]);
    onSave();
  };

  const toggleMember = (member) => {
    setShareTo((prev) =>
      prev.some((m) => m.id === member.id)
        ? prev.filter((m) => m.id !== member.id)
        : [...prev, { ...member, access: "read" }]
    );
  };

  return (
    <div>
      <h2>Create Note</h2>
      <textarea onChange={(e) => setNote(e.target.value)} />

      <h3>Share with:</h3>
      {TEAM.map((m) => (
        <div key={m.id}>
          <input type="checkbox" onChange={() => toggleMember(m)} />
          {m.name}
        </div>
      ))}

      <button onClick={handleSave}>Save Note</button>
    </div>
  );
};

export default NoteForm;
