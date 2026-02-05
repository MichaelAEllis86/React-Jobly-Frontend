// CompanyList.jsx Child component of CompanyPage to display list of companies in a table format. 
// Receives companies data as props from CompanyPage, has no state.

import Paper from "@mui/material/Paper";
import Avatar from "@mui/material/Avatar";
import Typography from "@mui/material/Typography";

import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";

import Link from "@mui/material/Link";
import { Link as RouterLink } from "react-router-dom";

function CompanyTable({ companies }) {
  return (
    <Paper variant="outlined">
      <TableContainer>
        <Table size="small" aria-label="companies table">
          <TableHead>
            <TableRow>
              <TableCell>Handle</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Description</TableCell>
              <TableCell align="right">Employees</TableCell>
              <TableCell>Logo</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {companies.map((c) => (
              <TableRow key={c.handle} hover>
                <TableCell sx={{ fontFamily: "monospace" }}>
                  {c.handle}
                </TableCell>

                <TableCell>
                  <Link
                    component={RouterLink}
                    to={`/companies/${c.handle}`}
                    underline="hover"
                    sx={{ fontWeight: 600 }}
                  >
                    {c.name}
                  </Link>
                </TableCell>

                <TableCell sx={{ maxWidth: 520 }}>
                  <Typography variant="body2" color="text.secondary" noWrap>
                    {c.description}
                  </Typography>
                </TableCell>

                <TableCell align="right">
                  {c.numEmployees ?? "—"}
                </TableCell>

                <TableCell>
                  {c.logoUrl ? (
                    <Avatar
                      src={c.logoUrl}
                      alt={`${c.name} logo`}
                      variant="rounded"
                      sx={{ width: 36, height: 36 }}
                    />
                  ) : (
                    <Avatar variant="rounded" sx={{ width: 36, height: 36 }}>
                      {c.name?.[0]?.toUpperCase() ?? "?"}
                    </Avatar>
                  )}
                </TableCell>
              </TableRow>
            ))}

            {companies.length === 0 && (
              <TableRow>
                <TableCell colSpan={5}>
                  <Typography sx={{ py: 3 }} color="text.secondary" align="center">
                    No companies found.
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

export default CompanyTable;
