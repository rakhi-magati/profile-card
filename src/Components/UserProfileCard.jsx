import React, { useState } from "react";
import "./UserProfileCard.css";

function UserProfileCard({ name, role, bio, image }) {
  const [isFollowing, setIsFollowing] = useState(false);
   const [chat, setChat] = useState(false);

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
  };

  return (
    <div className="profile-card">
      <img src={image} alt={name} className="profile-image" />

      <h2>{name}</h2>

      <h4>{role}</h4>

      <p>{bio}</p>

      <button onClick={handleFollow}>
        {isFollowing ? "Following" : "Follow"}
      </button>

       <button onClick={() => setChat(!chat)}>
        {chat ? "Chat" : "Chat with me"}
      </button>

    </div>
  );
}

export default UserProfileCard;