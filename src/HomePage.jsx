// HomePage.jsx
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { useAuth } from "./authContext";
import Button from "@mui/material/Button";
import LogoutIcon from "@mui/icons-material/Logout";
import LoginIcon from "@mui/icons-material/Login";
import { useNavigate } from "react-router-dom";


function HomePage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h3" gutterBottom>
        Welcome to Jobly
      </Typography>
      <Typography variant="body1" color="text.secondary">
        Browse companies, explore jobs, and manage your career.
      </Typography>
      {user ?  <Button
              onClick={logout}
              startIcon={<LogoutIcon />}
              variant="outlined"
              sx={{ color: "black", borderColor: "black" }}
            >
              Logout
            </Button>:  <Button
              onClick={ () => navigate("/login")}
              startIcon={<LoginIcon />}
              variant="outlined"
              sx={{ color: "black", borderColor: "black" }}
            >
              Login
            </Button>}
    </Box>
  );
}

export default HomePage;
