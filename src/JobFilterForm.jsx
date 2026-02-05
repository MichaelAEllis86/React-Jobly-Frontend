// JobFilterForm.jsx
// Child component to provide a form for filtering jobs based on title, minSalary, and hasEquity.
// Receives filterJobs function as prop from parent JobsPage to perform filtering.

import React, {useState} from "react";              
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Stack from "@mui/material/Stack";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";


function JobFilterForm({filterJobs}) {

    const initialFormState={
        title: "",
        minSalary: "",
        hasEquity: false
    }
    const [formData, setFormData]= useState(initialFormState);

    const handleChange= (evt)=>{
        const {name, value, type, checked}= evt.target;
        const val = type === "checkbox" ? checked : value;
        setFormData((fData)=>({ ...fData, [name]: val}));
    }

    const handleSubmit= (evt)=>{
        evt.preventDefault();
        const filters = {};
        if (formData.title) filters.title = formData.title;
        if (formData.minSalary) filters.minSalary = Number(formData.minSalary);
        if (formData.hasEquity) filters.hasEquity = formData.hasEquity;
        filterJobs(filters);
        setFormData(initialFormState);
    }
    
    return (
  <Box component="form" onSubmit={handleSubmit} sx={{ width: "100%" }}>
    <Stack
      direction={{ xs: "column", sm: "row" }}
      spacing={1.5}
      alignItems="center"
    >
      <TextField
        name="title"
        label="Title"
        placeholder="e.g. engineer"
        value={formData.title}
        onChange={handleChange}
        fullWidth
      />

      <TextField
        name="minSalary"
        label="Min Salary"
        type="number"
        value={formData.minSalary}
        onChange={handleChange}
        inputProps={{ min: 0 }}
        sx={{ width: { xs: "100%", sm: 180 } }}
      />

      <FormControlLabel
        control={
          <Checkbox
            name="hasEquity"
            checked={formData.hasEquity}
            onChange={handleChange}
          />
        }
        label="Has Equity"
      />

      <Button
        type="submit"
        variant="contained"
        sx={{ width: { xs: "100%", sm: "auto" } }}
      >
        Search
      </Button>

      <Button
        type="button"
        variant="outlined"
        sx={{ width: { xs: "100%", sm: "auto" } }}
        onClick={() => {
          setFormData(initialFormState);
          filterJobs({});
        }}
      >
        Reset
      </Button>
    </Stack>
  </Box>
);
}


export default JobFilterForm;