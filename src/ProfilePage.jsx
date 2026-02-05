import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import JoblyApi from "../api";
import ProfileUpdateForm from "./ProfileEditForm";
import { useAuth } from "./authContext";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import Divider from "@mui/material/Divider";
import CircularProgress from "@mui/material/CircularProgress";
import Alert from "@mui/material/Alert";
import Avatar from "@mui/material/Avatar";


// placeholder import (create later)
// import ProfileUpdateForm from "./ProfileUpdateForm";




function ProfilePage() {
    console.log("welcome to ProfilePage, here is your token:", JoblyApi.token);

    const {user} = useAuth();

    const [profile, setProfile] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState(null);

    useEffect(() => {
   
        async function loadProfile() {
            setLoading(true);
            setError(null);
            try{
            const profile = await JoblyApi.getUser(user.username);
            console.log(" this is the profile fetch data:", profile);
            setProfile(profile);

        }
        catch(err){
            console.error("error fetching profile data", err)
            setError("failed to fetch profile");

        }
        finally{
            setLoading(false);
        }

        }
        loadProfile();
        
    }, [user.username]);

     const saveProfile = async (updatedData) => {
      setLoading(true);
      setError(null);
      try {
          const updatedProfile = await JoblyApi.updateUser(user.username, updatedData);
          setProfile(updatedProfile);
          return true; 
      } catch (err) {
          setError("failed to update profile");
           return false; 
      } finally {
           setLoading(false);
    }
  };


    return (
  <Container maxWidth="md" sx={{ py: 4 }}>
    {loading ? (
      <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
        <CircularProgress />
      </Box>
    ) : error ? (
      <Alert severity="error">{error}</Alert>
    ) : profile ? (
      <Stack spacing={2}>
        <Card variant="outlined">
          <CardContent>
            <Stack direction="row" spacing={2} alignItems="center">
              <Avatar
                variant="rounded"
                sx={{ width: 64, height: 64 }}
              >
                {profile.username?.[0]?.toUpperCase() ?? "?"}
              </Avatar>

              <Box>
                <Typography variant="h5" sx={{ fontWeight: 700 }}>
                  {profile.firstName} {profile.lastName}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  @{profile.username}
                </Typography>
              </Box>
            </Stack>

            <Divider sx={{ my: 2 }} />

            <Stack spacing={0.75}>
              <Typography variant="body2" color="text.secondary">
                Email: {profile.email ?? "—"}
              </Typography>

              {/* If you later include isAdmin or other fields */}
              {profile.isAdmin !== undefined && (
                <Typography variant="body2" color="text.secondary">
                  Role: {profile.isAdmin ? "Admin" : "User"}
                </Typography>
              )}
            </Stack>
          </CardContent>
        </Card>

        <ProfileUpdateForm profile={profile} saveProfile={saveProfile} />
      </Stack>
    ) : null}
  </Container>
);
    

}


export default ProfilePage;

