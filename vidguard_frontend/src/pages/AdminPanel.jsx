import React from "react";
import AdminDashboard from "../components/AdminDashboard";
import { Paper } from "@mui/material";

function AdminPanel() {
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
          padding: "30px",
          borderRadius: "15px",
          background: "rgba(0,0,0,0.6)",
          color: "white",
          width: "700px",
          textAlign: "center",
        }}
      >
        <h2>Admin Panel</h2>
        <AdminDashboard />
      </Paper>
    </div>
  );
}

export default AdminPanel;
