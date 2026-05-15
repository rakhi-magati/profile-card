import React from "react";
import UserProfileCard from "./Components/UserProfileCard";


function App() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
         background: "linear-gradient(135deg, #4b006e, #a000c8, #ff00ff)"
      }}
    >
      <UserProfileCard
        name="Rakesh Magati"
        role="Frontend Developer"
        bio="Passionate React developer who loves building modern and responsive web applications."
        image="https://imgcdn.stablediffusionweb.com/2024/12/20/66360e82-80e3-4ecf-babb-c74769ef450b.jpg"
      />
    </div>
  );
}

export default App;