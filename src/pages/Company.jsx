// src/pages/CompanyProfile.jsx

import { useEffect, useState, useContext } from "react";
import {
  Container,
  Typography,
  Paper,
  TextField,
  Button,
  Box,
  Alert,
  Stack,
} from "@mui/material";
import axios from "axios";
import { Formik, Form, Field } from "formik";
import { AppContext } from "../context/AppContext";
import { useHistory } from "react-router-dom";

const glassBg = "rgba(255,255,255,0.04)";
const glassBorder = "rgba(0,229,255,0.25)";
const glowCyan = "0 0 22px rgba(0,229,255,0.45)";
const glowTeal = "0 0 22px rgba(29,233,182,0.45)";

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

const Company = () => {
  const [profile, setProfile] = useState({
    name: "ChemLedge Solution",
    gst: "HTR34RFD65WS3F",
    email: "chemledge@gmail.com",
    phone: "+91 78356 23943",
    address: "Mumbai, Maharashtra, India",
  });

  const { setIsLoggedIn } = useContext(AppContext);
  const history = useHistory();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
    history.push("/login");
  };

  useEffect(() => {
    axios
      .get(" https://generateapi.techsnack.online/api/profile", {
        headers: {
          Authorization: "0xboU7GLQsRBYLkq",
        },
      })
      .then((res) => {
        setProfile(res.data.Data);
      })
      .catch((err) => {
        console.log(err, "Failed to show profile");
      });
  }, []);

  return (
    <Box
      sx={{
        py: "60px",
        background:
          "radial-gradient(circle at top, rgba(0,229,255,0.08), transparent 40%), #0b1220",
      }}
    >
      <Container maxWidth="sm">
        <Typography
          variant="h5"
          gutterBottom
          sx={{
            color: "#fff",
            mb: 2,
          }}
        >
          Company Profile
        </Typography>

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
          <Formik enableReinitialize initialValues={profile}>
            {({ values }) => (
              <Form>
                <Stack spacing={2}>
                  <Field
                    name="name"
                    // label="Company Name"
                    as={TextField}
                    fullWidth
                    sx={fieldSx}
                    value={values.name}
                    disabled
                  />

                  <Field
                    name="gst"
                    // label="GST Number"
                    as={TextField}
                    fullWidth
                    sx={fieldSx}
                    value={values.gst}
                    disabled
                  />

                  <Field
                    name="email"
                    // label="Email"
                    as={TextField}
                    fullWidth
                    sx={fieldSx}
                    value={values.email}
                    disabled
                  />

                  <Field
                    name="phone"
                    // label="Phone"
                    as={TextField}
                    fullWidth
                    sx={fieldSx}
                    value={values.phone}
                    disabled
                  />

                  <Field
                    name="address"
                    // label="Address"
                    as={TextField}
                    fullWidth
                    sx={fieldSx}
                    value={values.address}
                    disabled
                  />
                </Stack>
              </Form>
            )}
          </Formik>

          <Button
            variant="contained"
            onClick={handleLogout}
            color="error"
            sx={{ mt: 3, fontWeight: 600 }}
          >
            Logout
          </Button>
        </Paper>
      </Container>
    </Box>
  );
};

export default Company;
