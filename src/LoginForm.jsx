import React, { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Stack from "@mui/material/Stack";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import { useNavigate } from "react-router-dom";

import { useAuth } from "./authContext";
import JoblyApi from "../api";

function LoginForm() {
    const { login, user } = useAuth();
    const navigate = useNavigate();

    const initialFormState = {
        username: "",
        password: ""
    };

    const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
    });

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
        try {
            const token = await JoblyApi.login(formData);
            login(token);
            setSnackbar({
                open: true,
                message: "Logged in successfully",
                severity: "success",
                        });
        }
        catch (err) {
            console.error("login failed", err);
            setSnackbar({
                open: true,
                message: "Login failed. Please check your credentials.",
                severity: "error",
            });
        }

    }

    const handleCloseSnackbar = (_, reason) => {
        if (reason === "clickaway") return;
        setSnackbar((s) => ({ ...s, open: false }));
  };

   return (
    <Box sx={{ width: "100%", display: "flex", justifyContent: "center", py: 4 }}>
      <Paper variant="outlined" sx={{ width: "100%", maxWidth: 480, p: 3 }}>
        <Stack spacing={2}>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            Log In
          </Typography>

          <Box component="form" onSubmit={handleSubmit}>
            <Stack spacing={1.5}>
              <TextField
                name="username"
                label="Username"
                value={formData.username}
                onChange={handleChange}
                autoComplete="username"
                fullWidth
                required
              />

              <TextField
                name="password"
                label="Password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="current-password"
                fullWidth
                required
              />

              <Button type="submit" variant="contained" fullWidth>
                Log In
              </Button>

              <Button
                type="button"
                variant="outlined"
                fullWidth
                onClick={() => setFormData(initialFormState)}
              >
                Clear
              </Button>
            </Stack>
          </Box>
        </Stack>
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


export default LoginForm;