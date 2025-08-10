import React, { useEffect, useState } from "react";

function App() {
  const [backendMessage, setBackendMessage] = useState("");

  useEffect(() => {
    fetch("https://pharmacy-erp-backend-7ljd.onrender.com") // Replace later after backend deploy
      .then((res) => res.json())
      .then((data) => setBackendMessage(data.message))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div style={{ textAlign: "center", padding: "50px", fontFamily: "Arial" }}>
      <h1>Pharmacy ERP</h1>
      <p>Manage your pharmacy efficiently — anywhere, anytime.</p>
      <button style={{ padding: "10px 20px", fontSize: "16px" }}>
        Learn More
      </button>
      <div style={{ marginTop: "30px", color: "green" }}>
        {backendMessage && <p>Backend says: {backendMessage}</p>}
      </div>
    </div>
  );
}

export default App;
