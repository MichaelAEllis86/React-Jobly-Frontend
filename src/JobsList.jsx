// JobsTable.jsx
// Child component to display a list of jobs in a table format.
// Receives jobs data as props from parent(s) CompanyDetailPage OR JobsPage. No state.

import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";

import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Button from "@mui/material/Button";

import Link from "@mui/material/Link";
import { Link as RouterLink } from "react-router-dom";

function JobsTable({ jobs, hasAppliedToJob, applyToJob }) {
  return (
    <Paper variant="outlined" sx={{ mt: 3 }}>
      <TableContainer>
        <Typography variant="h6" sx={{ p: 2 }}>
          Available Jobs
        </Typography>
        <Table size="small" aria-label="jobs table">
          <TableHead> 
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Title</TableCell>
              <TableCell align="right">Salary</TableCell>
              <TableCell align="right">Equity</TableCell>
              <TableCell >Company</TableCell>
              <TableCell >Company Handle</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {jobs.map((job) => (
              <TableRow key={job.id} hover>
                <TableCell sx={{ fontFamily: "monospace" }}>
                  {job.id}
                </TableCell>

                <TableCell>
                  <Link
                    component={RouterLink}
                    to={`/jobs/${job.id}`}
                    underline="hover"
                    sx={{ fontWeight: 600 }}
                  >
                    {job.title}
                  </Link>
                </TableCell>

                <TableCell align="right">
                  {job.salary !== null
                    ? `$${job.salary.toLocaleString()}`
                    : "—"}
                </TableCell>

                <TableCell align="right">
                   {job.equity != null && Number(job.equity) > 0
                   ? `${(Number(job.equity) * 100).toFixed(2)}%`
                   : "—"}
                </TableCell>
                     <TableCell>
                  <Link
                    component={RouterLink}
                    to={`/companies/${job.companyHandle}`}
                    underline="hover"
                    sx={{ fontWeight: 600 }}
                  >
                    {job.companyName}
                  </Link>
                </TableCell>
                <TableCell sx={{ fontFamily: "monospace" }}>
                  {job.companyHandle}
                </TableCell>
                <TableCell>
                  <Button
                    variant={hasAppliedToJob(job.id) ? "outlined" : "contained"}
                    disabled={hasAppliedToJob(job.id)}
                    onClick={() => applyToJob(job.id)}
            >
  {hasAppliedToJob(job.id) ? "Applied ✓" : "Apply"}
</Button>

                </TableCell>
              </TableRow>
            ))}

            {jobs.length === 0 && (
              <TableRow>
                <TableCell colSpan={4}>
                  <Typography
                    sx={{ py: 3 }}
                    color="text.secondary"
                    align="center"
                  >
                    No jobs available for this company.
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}

export default JobsTable;
