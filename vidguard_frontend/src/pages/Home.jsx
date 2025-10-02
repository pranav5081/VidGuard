import React from "react";
import { Button, Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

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
        elevation={10}
        style={{
          padding: "50px",
          borderRadius: "20px",
          background: "rgba(0, 0, 0, 0.6)",
          color: "white",
          maxWidth: "600px",
          textAlign: "center",
        }}
      >
        <h1 style={{ marginBottom: "20px", color: "#ffcc00" }}>Welcome to VidGuard</h1>
        <p style={{ fontSize: "18px" }}>
          Protect your videos with invisible & visible watermarking.
        </p>
        <div style={{ marginTop: "40px" }}>
          <Button
            variant="contained"
            size="large"
            onClick={() => navigate("/login", { state: { role: "user" } })}
            style={{
              marginRight: "20px",
              fontSize: "18px",
              padding: "15px 40px",
              backgroundColor: "#ffcc00",
              color: "black",
            }}
          >
            User Panel
          </Button>
          <Button
            variant="outlined"
            size="large"
            onClick={() => navigate("/login", { state: { role: "admin" } })}
            style={{
              fontSize: "18px",
              padding: "15px 40px",
              borderColor: "#ffcc00",
              color: "#ffcc00",
            }}
          >
            Admin Panel
          </Button>
        </div>
      </Paper>
    </div>
  );
}

export default Home;
