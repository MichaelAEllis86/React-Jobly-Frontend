// CompanyDetailPage.jsx Parent component to display detailed information about a specific company.
// Handles fetching of company detail data based on URL parameter 'handle' and manages loading and error states. Child component is CompanyCard and JobsList

import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "./authContext";
import JoblyApi from "../api";
import CompanyCard from "./CompanyCard";
import JobsList from "./JobsList";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";
import Stack from "@mui/material/Stack";
import Divider from "@mui/material/Divider";
import CircularProgress from "@mui/material/CircularProgress";
import Alert from "@mui/material/Alert";



function CompanyDetailPage() {
    console.log("welcome to CompanyListPage, here is your token:", JoblyApi.token);
    const { hasAppliedToJob, applyToJob } = useAuth();
    const [company, setCompany] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { handle } = useParams();

    useEffect(() => {
        async function loadCompany() {
            setLoading(true);
            setError(null);
            try{
                const company = await JoblyApi.getCompany(handle);
                console.log(" this is company detail fetch data:", company);
                setCompany(company);

            }
            catch(err){
                console.error("error fetching company detail data", err)
                setError("failed to fetch company details");
            }
            finally{
                setLoading(false);
            }
        }
        loadCompany();
    }, [handle]);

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
    ) : company ? ( <><CompanyCard company={company} /><JobsList jobs={company.jobs} hasAppliedToJob={hasAppliedToJob} applyToJob={applyToJob}/></>
      
    ) : null}
  </Container>
);

}

export default CompanyDetailPage;