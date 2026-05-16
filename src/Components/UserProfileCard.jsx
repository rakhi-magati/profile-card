import React, { useEffect, useState } from "react";
import "./UserProfileCard.css";

function UserProfileCard({ userId }) {
  const [user, setUser] = useState(null);
  const [chat, setChat] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isFollowing, setIsFollowing] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `https://jsonplaceholder.typicode.com/users/${userId}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch user data");
        }

        const data = await response.json();

        setUser(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [userId]);

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
  };

  if (loading) {
    return <h1 style={{ color: "white" }}>Loading...</h1>;
  }
  if (error) {
    return <h1 style={{ color: "red" }}>{error}</h1>;
  }
  return (
    <div className="profile-card">
      <img
        src={`https://i.pravatar.cc/300?img=${userId}`}
        alt={user.name}
        className="profile-image"
      />
      <h2>{user.name}</h2>
      <h4>{user.company.name}</h4>
      <p>
        <strong>Email:</strong> {user.email}
      </p>
      <p>
        <strong>Website:</strong> {user.website}
      </p>
      <p>
        <strong>City:</strong> {user.address.city}
      </p>
      <button onClick={handleFollow}>
        {isFollowing ? "Following" : "Follow"}
      </button>
      <button onClick={() => setChat(!chat)}> {chat ? "Chat" : "Chat with me"} </button>
    </div>
  );
}

export default UserProfileCard;