import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, useSearchParams } from "react-router-dom";
import { fetchRooms, makeReservation } from "../redux/store";

const ReservationForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const urlRoomId = searchParams.get("roomId");

  const { rooms } = useSelector((state) => state.rooms);
  const { loading } = useSelector((state) => state.reservations);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [roomId, setRoomId] = useState(urlRoomId || "");

  useEffect(() => {
    dispatch(fetchRooms());
  }, [dispatch]);

  const handleBook = (e) => {
    e.preventDefault();
    if (!name || !email || !checkIn || !checkOut || !roomId) {
      alert("Fill everything!");
      return;
    }

    const booking = {
      roomId: Number(roomId),
      guestName: name,
      email: email,
      checkIn: checkIn,
      checkOut: checkOut,
      guests: 1,
      status: "Confirmed",
      totalPrice: 200 // Fixed simple price for beginner look
    };

    dispatch(makeReservation(booking))
      .then(() => {
        alert("Booking Done!");
        navigate("/reservations");
      });
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Book A Room Form</h1>
      <form onSubmit={handleBook} style={{ border: "1px solid black", padding: "20px", width: "400px" }}>
        <p>Name: <input type="text" value={name} onChange={(e) => setName(e.target.value)} /></p>
        <p>Email: <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></p>
        <p>Select Room: 
          <select value={roomId} onChange={(e) => setRoomId(e.target.value)}>
            <option value="">Select</option>
            {rooms.map(r => r.available && <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
        </p>
        <p>Check-In: <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} /></p>
        <p>Check-Out: <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} /></p>
        <button type="submit" disabled={loading}>
          {loading ? "Please wait..." : "SUBMIT BOOKING"}
        </button>
      </form>
    </div>
  );
};

export default ReservationForm;
