import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchRooms } from "../redux/store";
import RoomDetails from "./RoomDetails";

const RoomList = () => {
  const dispatch = useDispatch();
  const { rooms, loading, error } = useSelector((state) => state.rooms);

  useEffect(() => {
    dispatch(fetchRooms());
  }, [dispatch]);

  if (loading) return <h2 style={{ padding: "20px" }}>Loading Rooms...</h2>;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Available Rooms</h1>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-around" }}>
        {rooms.map((room) => (
          <div key={room.id} style={{ width: "300px", margin: "10px" }}>
            <RoomDetails room={room} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default RoomList;
