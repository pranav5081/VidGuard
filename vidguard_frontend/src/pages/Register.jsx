import React, { useState } from "react";
import { Button, TextField, Paper } from "@mui/material";
import { Link } from "react-router-dom";

function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();
    // Later this will send data to backend
    alert(`Registered user: ${username}, ${email}`);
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
        <h2 style={{ color: "#ffcc00" }}>Register</h2>
        <form onSubmit={handleRegister}>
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
            label="Email"
            variant="outlined"
            type="email"
            fullWidth
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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
            color="secondary"
            fullWidth
            type="submit"
            style={{ marginTop: "20px", padding: "12px" }}
          >
            Register
          </Button>
        </form>
        <p style={{ marginTop: "15px" }}>
          Already have an account?{" "}
          <Link to="/login" style={{ color: "#ffcc00" }}>
            Login
          </Link>
        </p>
      </Paper>
    </div>
  );
}

export default Register;
