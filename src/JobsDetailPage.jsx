// JobsDetailPage.jsx
// Parent component to display detailed information about a specific job.
// Fetches job data from API and passes it as props to child JobCard component.

import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import JoblyApi from "../api";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Alert from "@mui/material/Alert";
import JobCard from "./JobCard";




function JobsDetailPage() {
    console.log("welcome to JobsDetailPage, here is your token:", JoblyApi.token);

    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { id } = useParams();

    useEffect(() => {
        async function loadJob() {
            setLoading(true);
            setError(null);
            try{
                const job = await JoblyApi.getJob(id);
                console.log(" this is job detail fetch data:", job);
                setJob(job);

            }
            catch(err){
                console.error("error fetching job detail data", err)
                setError("failed to fetch job details");
            }
            finally{
                setLoading(false);
            }
        }
        loadJob();
    }, [id]);

    return (
  <Container maxWidth="md" sx={{ py: 4 }}>
    {loading ? (
      <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
        <CircularProgress />
      </Box>
    ) : error ? (
      <Alert severity="error">
        {error}
      </Alert>
    ) : job ? (<JobCard job={job} />) : null}
  </Container>
);
}

export default JobsDetailPage;