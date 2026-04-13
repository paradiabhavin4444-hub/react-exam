import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Home = () => {
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <h1>Welcome to Our Hotel!</h1>
      <p>This is a simple website to book rooms in our hotel.</p>
      
      {isAuthenticated ? (
        <h3>Hello, {user.name}!</h3>
      ) : (
        <p>Please login to book a room.</p>
      )}

      <div style={{ marginTop: "30px" }}>
        <Link to="/rooms">
          <button style={{ padding: "10px 20px", fontSize: "18px", backgroundColor: "green", color: "white", cursor: "pointer" }}>
            View All Rooms
          </button>
        </Link>
      </div>

      <div style={{ marginTop: "100px" }}>
        <img 
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500" 
          alt="Hotel" 
          style={{ width: "400px", border: "5px solid black" }} 
        />
      </div>

      <footer style={{ marginTop: "100px" }}>
        <p>Contact us at: hotel@email.com</p>
      </footer>
    </div>
  );
};

export default Home;
