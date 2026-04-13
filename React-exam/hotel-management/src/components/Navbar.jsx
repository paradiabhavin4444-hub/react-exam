import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { NavLink, useNavigate } from "react-router-dom";
import { logoutUser } from "../redux/store";

const Navbar = () => {
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate("/login");
  };

  const navStyle = {
    backgroundColor: "blue",
    padding: "15px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  };

  const linkStyle = {
    color: "white",
    textDecoration: "none",
    marginRight: "20px"
  };

  return (
    <div style={navStyle}>
      <div>
        <NavLink to="/" style={{ ...linkStyle, fontWeight: "bold", fontSize: "20px" }}>
          MY HOTEL
        </NavLink>
        <NavLink to="/" style={linkStyle}>Home</NavLink>
        <NavLink to="/rooms" style={linkStyle}>Rooms</NavLink>
        {isAuthenticated && (
          <>
            <NavLink to="/reservations/new" style={linkStyle}>Book Room</NavLink>
            <NavLink to="/reservations" style={linkStyle}>My Bookings</NavLink>
          </>
        )}
      </div>

      <div>
        {isAuthenticated ? (
          <span style={{ color: "yellow" }}>
            Welcome {user.name} | 
            <button onClick={handleLogout} style={{ marginLeft: "10px" }}>Logout</button>
          </span>
        ) : (
          <NavLink to="/login" style={linkStyle}>Login</NavLink>
        )}
      </div>
    </div>
  );
};

export default Navbar;
