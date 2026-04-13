import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchReservations, cancelReservation } from "../redux/store";

const ReservationList = () => {
  const dispatch = useDispatch();
  const { reservations, loading, error } = useSelector((state) => state.reservations);

  useEffect(() => {
    dispatch(fetchReservations());
  }, [dispatch]);

  const handleCancel = (id) => {
    if (window.confirm("Do you really want to cancel?")) {
      dispatch(cancelReservation(id));
    }
  };

  if (loading) return <h3>Loading Bookings...</h3>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>My Bookings</h1>
      {reservations.length === 0 ? (
        <p>No reservations found.</p>
      ) : (
        <table border="1" style={{ width: "100%", textAlign: "left" }}>
          <thead>
            <tr style={{ backgroundColor: "blue", color: "white" }}>
              <th>ID</th>
              <th>Guest Name</th>
              <th>Check-In</th>
              <th>Check-Out</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {reservations.map((res) => (
              <tr key={res.id}>
                <td>{res.id}</td>
                <td>{res.guestName}</td>
                <td>{res.checkIn}</td>
                <td>{res.checkOut}</td>
                <td>
                  <button onClick={() => handleCancel(res.id)}>CANCEL</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ReservationList;
