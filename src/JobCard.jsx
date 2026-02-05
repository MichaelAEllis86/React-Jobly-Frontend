// JobCard.jsx
// Child component to display detailed information about a specific job.
// Receives job data as props from parent JobsDetailPage, has no state.

import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import CardContent from "@mui/material/CardContent";
import Stack from "@mui/material/Stack";
import Link from "@mui/material/Link";
import { Link as RouterLink } from "react-router-dom";

function JobCard({ job }) {
  return (
    <Card variant="outlined">
      <CardContent>
        <Stack spacing={1.5}>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            {job.title}
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Job ID: {job.id}
          </Typography>

          <Divider sx={{ my: 1.5 }} />

          <Stack direction="row" spacing={4}>
            <Typography variant="body2" color="text.secondary">
              Salary:{" "}
              {job.salary !== null
                ? `$${job.salary.toLocaleString()}`
                : "—"}
            </Typography>

            <Typography variant="body2" color="text.secondary">
              Equity:{" "}
              {job.equity && Number(job.equity) > 0
                ? `${(Number(job.equity) * 100).toFixed(2)}%`
                : "—"}
            </Typography>
          </Stack>

          <Box>
            <Typography variant="body2" color="text.secondary">
              Company:{" "}
              <Link
                component={RouterLink}
                to={`/companies/${job.company.handle}`}
                underline="hover"
                sx={{ fontWeight: 600 }}
              >
                {job.company.name}
              </Link>
            </Typography>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
}

export default JobCard;
