// CompanyPage.jsx Parent component to CompanyList and CompanyFilterForm. Handles fetching and filtering of companies data,
// and their states, and passes data and functions as props to child components.
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import CompanyFilterForm from "./CompanyFilterForm";
import CompanyList from "./CompanyList";
import JoblyApi from "../api";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Alert from "@mui/material/Alert";
import CircularProgress from "@mui/material/CircularProgress";


function CompanyPage() {
    console.log("welcome to CompanyListPage, here is your token:", JoblyApi.token);
    
    const navigate = useNavigate();
    const [companies, setCompanies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function loadCompanies() {
            setLoading(true);
            setError(null);
            try{
                const companies = await JoblyApi.getCompanies();
                console.log(" this is intial companies fetch data:", companies);
                setCompanies(companies);

            }
            catch(err){
                console.error("error fetching initial on-load company data", err)
                setError("failed to fetch initial companies");
            }
            finally{
                setLoading(false);
            }
        }
        loadCompanies();
    }, []);

    const filterCompanies = async (filters) => {
        setLoading(true);
        setError(null);
        try{
            const companies = await JoblyApi.getCompanies(filters);
            console.log(" this is filtered companies fetch data:", companies);
            setCompanies(companies);
        }
        catch(err){
            console.error("error fetching filtered company data", err)
            setError("failed to fetch filtered companies");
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
          Companies
        </Typography>

        {/* Placeholder for filter form later */}
        {/* <CompanyFilterForm onSearch={filterCompanies} /> */}
        <CompanyFilterForm filterCompanies={filterCompanies} />
      </Box>

      {error && (
        <Alert severity="error">
          {error}
        </Alert>
      )}

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
          <CircularProgress />
        </Box>
      ) : (<CompanyList companies={companies} />   
      )}
    </Stack>
  </Container>
);


}

export default CompanyPage;