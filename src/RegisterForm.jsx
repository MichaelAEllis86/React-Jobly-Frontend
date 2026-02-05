import React, { useState, useEffect } from "react";
import JoblyApi from "../api";
import { useAuth } from "./authContext";
import { useNavigate } from "react-router-dom";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Stack from "@mui/material/Stack";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";


function RegisterForm() {

    const {user, login} = useAuth();

    const navigate = useNavigate();

    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "success",
    });

    const initialFormState = {
        username: "",
        password: "",
        firstName: "",
        lastName: "",
        email: ""
    }

    const [formData, setFormData] = useState(initialFormState);

    // useEffect here for redirect if logged in?
    useEffect(() => {
    if (user) {
        setSnackbar({
            open: true,
            message: "Already logged in redirecting...",
            severity: "info",
            });
      navigate("/"); // or /dashboard
      
    }
  }, [user, navigate]);

    const handleChange = (evt) => {
        const { name, value } = evt.target;
        setFormData((fData) => ({ ...fData, [name]: value }));
    };

    const handleSubmit = async (evt) => {
        evt.preventDefault();
        try{
            const token = await JoblyApi.signup(formData);
            login(token);
            setSnackbar({
                open: true,
                message: "Registered successfully, logging in...",
                severity: "success",
            });
        }
        catch(err){
            console.error("registration failed", err);
            setSnackbar({
                open: true,
                message: "Registration failed. Please try again.",
                severity: "error",
            });
        }
    }

     const handleCloseSnackbar = (_, reason) => {
        if (reason === "clickaway") return;
        setSnackbar((s) => ({ ...s, open: false }));
  };

  return (
  <Box
    sx={{
      minHeight: "80vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <Paper elevation={3} sx={{ p: 4, width: "100%", maxWidth: 420 }}>
      <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
        Register
      </Typography>

      <Box component="form" onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <TextField
            name="username"
            label="Username"
            value={formData.username}
            onChange={handleChange}
            required
            fullWidth
          />

          <TextField
            name="password"
            label="Password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            required
            fullWidth
          />

          <TextField
            name="firstName"
            label="First Name"
            value={formData.firstName}
            onChange={handleChange}
            required
            fullWidth
          />

          <TextField
            name="lastName"
            label="Last Name"
            value={formData.lastName}
            onChange={handleChange}
            required
            fullWidth
          />

          <TextField
            name="email"
            label="Email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
            fullWidth
          />

          <Button
            type="submit"
            variant="contained"
            size="large"
            sx={{ mt: 1 }}
          >
            Register
          </Button>
        </Stack>
      </Box>
    </Paper>

    <Snackbar
      open={snackbar.open}
      autoHideDuration={4000}
      onClose={handleCloseSnackbar}
      anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
    >
      <Alert
        onClose={handleCloseSnackbar}
        severity={snackbar.severity}
        sx={{ width: "100%" }}
      >
        {snackbar.message}
      </Alert>
    </Snackbar>
  </Box>
);


}

export default RegisterForm;