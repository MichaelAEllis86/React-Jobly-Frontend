// CompanyFilterForm.jsx Child component of CompanyPage to handle filtering of companies. 
// Receives filterCompanies function as prop from CompanyPage to apply filters and change parent state in 
// CompanyPage.

import React, {useState} from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Stack from "@mui/material/Stack";

function CompanyFilterForm({filterCompanies}) {

    const initialFormState={
        name: "",
        minEmployees: "",
        maxEmployees: ""
    }
    const [formData, setFormData]= useState(initialFormState);
    const handleChange= (evt)=>{
        const {name, value}= evt.target;
        setFormData((fData)=>({ ...fData, [name]: value}));
    }

    const handleSubmit= (evt)=>{
        evt.preventDefault();
        const filters = {};
        if (formData.name) filters.name = formData.name;
        if (formData.minEmployees) filters.minEmployees = Number(formData.minEmployees);
        if (formData.maxEmployees) filters.maxEmployees = Number(formData.maxEmployees);
        filterCompanies(filters);
        setFormData(initialFormState);
    }

    return (
    <Box component="form" onSubmit={handleSubmit} sx={{ width: "100%" }}>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} alignItems="center">
        <TextField
          name="name"
          label="Name"
          placeholder="e.g. tech"
          value={formData.name}
          onChange={handleChange}
          fullWidth
        />

        <TextField
          name="minEmployees"
          label="Min Employees"
          type="number"
          value={formData.minEmployees}
          onChange={handleChange}
          inputProps={{ min: 0 }}
          sx={{ width: { xs: "100%", sm: 180 } }}
        />

        <TextField
          name="maxEmployees"
          label="Max Employees"
          type="number"
          value={formData.maxEmployees}
          onChange={handleChange}
          inputProps={{ min: 0 }}
          sx={{ width: { xs: "100%", sm: 180 } }}
        />

        <Button type="submit" variant="contained" sx={{ width: { xs: "100%", sm: "auto" } }}>
          Search
        </Button>

        <Button
          type="button"
          variant="outlined"
          sx={{ width: { xs: "100%", sm: "auto" } }}
          onClick={() => {
            setFormData(initialFormState);
            filterCompanies({});
          }}
        >
          Reset
        </Button>
      </Stack>
    </Box>
  );

}

export default CompanyFilterForm;