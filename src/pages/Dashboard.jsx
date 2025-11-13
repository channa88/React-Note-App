import React from "react";
import AddressForm from "../components/AddressForm";
import NoteForm from "../components/NoteForm";
import NotesList from "../components/NotesList";

const Dashboard = ({ onNoteSaved }) => {
  return (
    <div>
      <AddressForm />
      <NoteForm onSave={onNoteSaved} />
      <NotesList />
    </div>
  );
};

export default Dashboard;
