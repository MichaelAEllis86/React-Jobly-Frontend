// JobsPage.jsx
// Parent component to display list of jobs with filtering options.
// Manages state for jobs data, loading, and error handling. Child components are JobFilterForm and JobsList.
// passes down filterJobs function to JobFilterForm and jobs data to JobsList.

import { useState, useEffect } from "react";
import { useAuth } from "./authContext";
import JobsList from "./JobsList";
import JobFilterForm from "./JobFilterForm";
import JoblyApi from "../api";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Alert from "@mui/material/Alert";
import CircularProgress from "@mui/material/CircularProgress";

function JobsPage() {
    console.log("welcome to JobsPage, here is your token:", JoblyApi.token);
    
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const {user, hasAppliedToJob, applyToJob} = useAuth();

    useEffect(() => {
        async function loadJobs() {
            setLoading(true);
            setError(null);
            try{
                const jobs = await JoblyApi.getJobs();
                console.log(" this is intial jobs fetch data:", jobs);
                setJobs(jobs);

            }
            catch(err){
                console.error("error fetching initial on-load job data", err)
                setError("failed to fetch initial jobs");
            }
            finally{
                setLoading(false);
            }
        }
        loadJobs();
    }, []);
    
    const filterJobs = async (filters) => {
        setLoading(true);
        setError(null);
        try{
            const jobs = await JoblyApi.getJobs(filters);
            console.log(" this is filtered jobs fetch data:", jobs);
            setJobs(jobs);
        }
        catch(err){
            console.error("error fetching filtered job data", err)
            setError("failed to fetch filtered jobs");
        }
        finally{
            setLoading(false);
        }
    }

    return (
  <Container maxWidth="lg" sx={{ py: 3 }}>
    <Stack spacing={2}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        <Typography variant="h4" component="h1">
          Jobs
        </Typography>

        <JobFilterForm filterJobs={filterJobs} />
      </Box>

      {error && <Alert severity="error">{error}</Alert>}

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
          <CircularProgress />
        </Box>
      ) : (
        <JobsList jobs={jobs} hasAppliedToJob={hasAppliedToJob} applyToJob={applyToJob}/>
      )}
    </Stack>
  </Container>
);

    
}

export default JobsPage;