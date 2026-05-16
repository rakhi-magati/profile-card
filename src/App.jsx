import React, { useState } from "react";
import UserProfileCard from "./Components/UserProfileCard";

function App() {
  const [userId, setUserId] = useState(1);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "98vh",
        width: "100%",
        background: "linear-gradient(135deg, #240046, #5a189a, #ff00ff)",
        backgroundSize: "cover",
        // padding: "20px",
        gap: "25px",
      }}
    >
      {/* User Buttons */}
      <div
        style={{
          display: "flex",
          gap: "12px",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {[1, 2, 3, 4, 5].map((id) => (
          <button
            key={id}
            onClick={() => setUserId(id)}
            style={{
              padding: "10px 20px",
              margin: "10px 5px",
              border: "1px solid #ccc",
              borderRadius: "8px",
              backgroundColor: userId === id ? "#7b2cbf" : "#ffffff",
              color: userId === id ? "#ffffff" : "#333",
              cursor: "pointer",
              fontSize: "15px",
              fontWeight: "500",
              transition: "0.2s",
            }}
          >
            User {id}
          </button>
        ))}
      </div>

      {/* Profile Card */}
      <UserProfileCard userId={userId} />
    </div >
  );
}

export default App;