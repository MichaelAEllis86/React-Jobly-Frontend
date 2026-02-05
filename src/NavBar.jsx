import { Link as RouterLink } from "react-router-dom";
import { useAuth } from "./authContext";

import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";

/* Icons */
import WorkOutlineIcon from "@mui/icons-material/WorkOutline";
import BusinessIcon from "@mui/icons-material/Business";
import WorkIcon from "@mui/icons-material/Work";
import LoginIcon from "@mui/icons-material/Login";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import LogoutIcon from "@mui/icons-material/Logout";
import HomeIcon from "@mui/icons-material/Home";

function NavBar() {
  const { user, logout } = useAuth();

  return (
    <AppBar
      position="fixed"
      elevation={1}
      sx={{ backgroundColor: "#1f2933" }}
    >
      <Toolbar sx={{ maxWidth: "lg", mx: "auto", width: "100%" }}>
        {/* Brand */}
        <Stack
          direction="row"
          spacing={1}
          alignItems="center"
          component={RouterLink}
          to="/"
          sx={{ textDecoration: "none", color: "white" }}
        >
          <WorkOutlineIcon />
          <Typography variant="h6" sx={{ fontWeight: 800 }}>
            Jobly
          </Typography>
        </Stack>

        <Box sx={{ flexGrow: 1 }} />

        {/* Links */}
        {!user ? (
          <Stack direction="row" spacing={1}>
            <Button
              component={RouterLink}
              to="/"
              startIcon={<HomeIcon />}
              sx={{ color: "white" }}
            >
              Home
            </Button>

            <Button
              component={RouterLink}
              to="/login"
              startIcon={<LoginIcon />}
              sx={{ color: "white" }}
            >
              Login
            </Button>

            <Button
              component={RouterLink}
              to="/signup"
              startIcon={<PersonAddIcon />}
              variant="contained"
            >
              Sign Up
            </Button>
          </Stack>
        ) : (
          <Stack direction="row" spacing={1} alignItems="center">
            <Button
              component={RouterLink}
              to="/companies"
              startIcon={<BusinessIcon />}
              sx={{ color: "white" }}
            >
              Companies
            </Button>

            <Button
              component={RouterLink}
              to="/jobs"
              startIcon={<WorkIcon />}
              sx={{ color: "white" }}
            >
              Jobs
            </Button>

            <Button
            component={RouterLink}
            to={`/profile`}
            startIcon={<AccountCircleIcon />}
            sx={{ color: "white" }}
          >
            Profile
          </Button> 

            <Typography
              variant="body2"
              sx={{ color: "#d1d5db", mx: 1 }}
            >
              {user.username}
            </Typography>

            <Button
              onClick={logout}
              startIcon={<LogoutIcon />}
              variant="outlined"
              sx={{ color: "white", borderColor: "white" }}
            >
              Logout
            </Button>
          </Stack>
        )}
      </Toolbar>
    </AppBar>
  );
}

export default NavBar;

