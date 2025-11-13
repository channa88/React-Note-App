import React, { useEffect, useState } from "react";
import Register from "./components/Register";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import { getData } from "./utils/storage";

const App = () => {
  const [registered, setRegistered] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const u = getData("user");
    if (u) {
      setUser(u);
      setRegistered(true);
    }
  }, []);

  const handleRegister = () => {
    const u = getData("user");
    setUser(u);
    setRegistered(true);
  };

  return (
    <div className="app">
      <h1 style={{ marginBottom: 16 }}>
        Notes App (Local) — PIN lookup integrated
      </h1>
      {!registered ? (
        <Register onRegister={handleRegister} />
      ) : (
        <>
          <Home user={user} />
          <Dashboard onNoteSaved={() => alert("Note saved")} />
        </>
      )}
      <div style={{ marginTop: 16 }} className="card">
        <small>
          Tip: Open your browser devtools → Application → Local Storage to
          inspect data.
        </small>
      </div>
    </div>
  );
};

export default App;
