import React, { useState } from "react";
import { Button, TextField, Paper } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  // role comes from Home page button
  const role = location.state?.role || "user";

  const handleLogin = (e) => {
    e.preventDefault();

    if (role === "admin") {
      if (username === "admin" && password === "admin123") {
        alert("Welcome Admin!");
        navigate("/admin");
      } else {
        alert("Invalid Admin Credentials");
      }
    } else {
      if (username === "user" && password === "user123") {
        alert("Welcome User!");
        navigate("/user");
      } else {
        alert("Invalid User Credentials");
      }
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        paddingTop: "60px",
      }}
    >
      <Paper
        elevation={8}
        style={{
          padding: "40px",
          borderRadius: "15px",
          background: "rgba(0,0,0,0.7)",
          color: "white",
          width: "400px",
          textAlign: "center",
        }}
      >
        <h2 style={{ color: "#ffcc00" }}>
          {role === "admin" ? "Admin Login" : "User Login"}
        </h2>
        <form onSubmit={handleLogin}>
          <TextField
            label="Username"
            variant="outlined"
            fullWidth
            margin="normal"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            InputLabelProps={{ style: { color: "white" } }}
            InputProps={{ style: { color: "white" } }}
          />
          <TextField
            label="Password"
            variant="outlined"
            type="password"
            fullWidth
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            InputLabelProps={{ style: { color: "white" } }}
            InputProps={{ style: { color: "white" } }}
          />
          <Button
            variant="contained"
            color="primary"
            fullWidth
            type="submit"
            style={{ marginTop: "20px", padding: "12px" }}
          >
            Login
          </Button>
        </form>
      </Paper>
    </div>
  );
}

export default Login;
