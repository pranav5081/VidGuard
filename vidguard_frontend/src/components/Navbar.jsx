import React from "react";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <AppBar
      position="fixed"
      sx={{
        backgroundColor: "rgba(0, 0, 0, 0.85)",
        backdropFilter: "blur(10px)",
        boxShadow: "0px 4px 10px rgba(0,0,0,0.3)",
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        {/* Logo */}
        <Typography
          variant="h5"
          sx={{ fontWeight: "bold", letterSpacing: "2px", color: "#ffcc00" }}
        >
          VidGuard
        </Typography>

        {/* Menu */}
        <Box>
          <Button
            color="inherit"
            component={Link}
            to="/"
            sx={{ fontSize: "16px", marginLeft: "10px" }}
          >
            Home
          </Button>
          <Button
            color="inherit"
            component={Link}
            to="/login"
            state={{ role: "user" }}   // ✅ Navbar login will always be user login
            sx={{ fontSize: "16px", marginLeft: "10px" }}
          >
            Login
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
