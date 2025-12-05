import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [status, setStatus] = useState("Ellenőrzés...");

  const checkOnlineStatus = async () => {
    try {
      await axios.get("https://www.google.com", { timeout: 5000 });
      setStatus("Online");
    } catch (error) {
      setStatus("Offline");
    }
  };

  useEffect(() => {
    checkOnlineStatus();
    const idozito = setInterval(checkOnlineStatus, 10000);

    return () => clearInterval(idozito);
  }, []);

  return (
    <div className="App">
      <div className="status">{status}</div>
    </div>
  );
}

export default App;
