// CompanyCard.jsx Child component to display detailed information about a specific company.
// Receives company data as props from parent CompanyDetailPage, has no state.


import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";
import Divider from "@mui/material/Divider";
import CardContent from "@mui/material/CardContent";
import Stack from "@mui/material/Stack";

    function CompanyCard({ company }) {
    return (
        <Card variant="outlined">
        <CardContent>
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar
              src={company.logoUrl || ""}
              alt={`${company.name} logo`}
              variant="rounded"
              sx={{ width: 64, height: 64 }}
            >
              {company.name?.[0]?.toUpperCase() ?? "?"}
            </Avatar>

            <Box>
              <Typography variant="h5" sx={{ fontWeight: 700 }}>
                {company.name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Handle: {company.handle}
              </Typography>
            </Box>
          </Stack>

          <Divider sx={{ my: 2 }} />

          <Typography variant="body1" sx={{ mb: 2 }}>
            {company.description}
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Employees: {company.numEmployees ?? "—"}
          </Typography>
        </CardContent>
      </Card>
    )
    }

export default CompanyCard;