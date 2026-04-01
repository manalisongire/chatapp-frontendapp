import React, { useState } from "react";
import Chat from "./chat";
import "./App.css";

function App() {
  const [start, setStart] = useState(false);

  return (
    <div className="app">
      {!start ? (
        <div className="home">
          <h1> Anonymous Chat</h1>
          <p>Talk to random strangers instantly</p>
          <button onClick={() => setStart(true)}>Start Chat</button>
        </div>
      ) : (
        <Chat />
      )}
    </div>
  );
}

export default App;