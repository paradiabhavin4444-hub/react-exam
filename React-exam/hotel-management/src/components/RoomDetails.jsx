import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const RoomDetails = ({ room }) => {
  const { isAuthenticated } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const handleBook = () => {
    if (isAuthenticated) {
      navigate(`/reservations/new?roomId=${room.id}`);
    } else {
      navigate("/login");
    }
  };

  return (
    <div style={{ border: "2px solid blue", padding: "10px", backgroundColor: "white", position: "relative" }}>
      {/* Available Badge for Beginner Look */}
      {room.available && (
        <div style={{ 
          position: "absolute", 
          top: "10px", 
          left: "10px", 
          backgroundColor: "green", 
          color: "white", 
          padding: "5px",
          fontWeight: "bold",
          zIndex: 1
        }}>
          AVAILABLE
        </div>
      )}

      <img src={room.image} alt={room.name} style={{ width: "100%", height: "150px" }} />
      <h3>{room.name}</h3>
      <p><b>Type:</b> {room.type}</p>
      <p><b>Price:</b> ${room.price} per night</p>
      <p>{room.description}</p>
      
      {room.available ? (
        <button onClick={handleBook} style={{ backgroundColor: "blue", color: "white", padding: "10px", cursor: "pointer", width: "100%" }}>
          BOOK THIS ROOM
        </button>
      ) : (
        <p style={{ color: "red", fontWeight: "bold", textAlign: "center" }}>ALREADY BOOKED</p>
      )}
    </div>
  );
};

export default RoomDetails;
