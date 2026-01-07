// ==src/pages/Company.jsx===

import { useState, useEffect } from "react";
import { Container, TextField, Stack, Typography, Paper } from "@mui/material";
import Box from "@mui/material/Box";
import { Formik, Form, Field } from "formik";
import axios from "axios";

const fieldSx = {
  "& .MuiInputBase-input": {
    color: "#d1d0d0ff",
    WebkitTextFillColor: "#d1d0d0ff",
  },
  "& .MuiOutlinedInput-root": {
    borderRadius: "12px",
    "& fieldset": {
      borderColor: "#1de9b6",
    },
    "&:hover fieldset": {
      borderColor: "#1de9b6",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#00e5ff",
    },
  },
  "& select": {
    backgroundColor: "transparent",
    color: "#a8a7a7ff",
  },
  "& .MuiInputLabel-root": {
    color: "#00e5ff",
  },
  "& .MuiInputLabel-root.Mui-focused": {
    color: "#1de9b6",
  },
  "& .MuiMenuItem-root": {
    color: "#00e5ff",
    backgroundColor: "#030709",
  },
  "& .MuiMenuItem-root.Mui-selected": {
    backgroundColor: "rgba(0,229,255,0.15)",
  },
  "& .MuiOutlinedInput-root.Mui-disabled fieldset": {
    borderColor: "#00e5ff",
  },
  "& .MuiInputLabel-root.Mui-disabled": {
    color: "#00e5ff",
  },
  "& .MuiInputBase-input.Mui-disabled": {
    WebkitTextFillColor: "#b0f7ff",
  },
};

const glassBg = "rgba(255,255,255,0.04)";
const glassBorder = "rgba(0,229,255,0.25)";
const glowCyan = "0 0 22px rgba(0,229,255,0.45)";
const glowTeal = "0 0 22px rgba(29,233,182,0.45)";

const Company = () => {
  const [profile, setProfile] = useState([]);

  useEffect(() => {
    axios
      .get("https://generateapi.techsnack.online/api/profile", {
        headers: {
          Authorization: "0xboU7GLQsRBYLkq",
        },
      })
      .then((res) => {
        setProfile(res.data.Data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [setProfile]);

  return (
    <>
      <Box
        sx={{
          py: "60px",
          background:
            "radial-gradient(circle at top, rgba(0,229,255,0.08), transparent 40%), #0b1220",
        }}
      >
        <Container maxWidth="md">
          <Typography
            variant="h5"
            gutterBottom
            sx={{
              color: "#fff",
              mb: 2,
            }}
          >
            ChemLedge Solution
          </Typography>

          {/* ---inventory-form--- */}

          <Paper
            sx={{
              p: 3,
              mb: 4,
              background: glassBg,
              backdropFilter: "blur(16px)",
              borderRadius: "18px",
              border: `1px solid ${glassBorder}`,
              boxShadow: glowTeal,
            }}
          >
            <Typography
              variant="h6"
              sx={{
                fontFamily: "monospace",
                fontStyle: "italic",
                color: "#fff",
                mb: 2,
              }}
            >
              Profile
            </Typography>

            <Form>
              <Stack spacing={2}>
                <Field
                  name="name"
                  label="Company Name"
                  as={TextField}
                  fullWidth
                  sx={fieldSx}
                />

                <Field
                  name="gst"
                  label="GST Number"
                  as={TextField}
                  fullWidth
                  sx={fieldSx}
                />

                <Field
                  name="email"
                  label="Email"
                  type="email"
                  as={TextField}
                  fullWidth
                  sx={fieldSx}
                />

                <Field
                  name="phone"
                  label="Phone"
                  as={TextField}
                  fullWidth
                  sx={fieldSx}
                />

                <Field
                  name="address"
                  label="Address"
                  as={TextField}
                  fullWidth
                  sx={fieldSx}
                />
              </Stack>
            </Form>
          </Paper>
        </Container>
      </Box>
    </>
  );
};

export default Company;
