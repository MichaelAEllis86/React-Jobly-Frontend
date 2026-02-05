import { Navigate } from "react-router-dom";
import { useAuth } from "./authContext";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;
