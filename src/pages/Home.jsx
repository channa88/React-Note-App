import React from "react";

const Home = ({ user }) => {
  return (
    <div className="card">
      <h2>Welcome {user?.name}</h2>
      <p>
        <small>Local-only demo: all data stored in browser localStorage.</small>
      </p>
    </div>
  );
};

export default Home;
