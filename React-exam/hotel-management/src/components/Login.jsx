import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../redux/store";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector((state) => state.auth);

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === "" || password === "") {
      setError("Please fill all fields!");
      return;
    }
    dispatch(loginUser(username, password))
      .then(() => navigate("/"))
      .catch((err) => setError("Invalid login!"));
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "50px" }}>
      <div style={{ border: "1px solid black", padding: "20px", width: "300px" }}>
        <h2>Login Page</h2>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: "10px" }}>
            <label>Username:</label><br />
            <input 
              type="text" 
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
              style={{ width: "100%" }}
            />
          </div>
          <div style={{ marginBottom: "10px" }}>
            <label>Password:</label><br />
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              style={{ width: "100%" }}
            />
          </div>
          <button type="submit" style={{ width: "100%", padding: "10px" }}>
            {loading ? "Loading..." : "Login"}
          </button>
        </form>
        <p style={{ marginTop: "15px", fontSize: "12px" }}>
          Try admin / admin123
        </p>
      </div>
    </div>
  );
};

export default Login;
