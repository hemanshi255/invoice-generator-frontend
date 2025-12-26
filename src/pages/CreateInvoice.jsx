// === CreateInvoice.jsx ===

import React, { useState, useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Paper,
  Grid,
} from "@mui/material";
import axios from "axios";
import Layout from "../components/Layout";
import { Field, Form, Formik } from "formik";

const textFieldStyle = {
  "& .MuiInputBase-input": {
    color: "#666",
    WebkitTextFillColor: "#666",
  },
  "& .MuiInputLabel-root": {
    color: "#00e5ff",
  },
  "& .MuiInputLabel-root.Mui-disabled": {
    color: "#00e5ff",
  },
  "& .MuiOutlinedInput-root": {
    "& fieldset": {
      borderColor: "#1de9b6",
    },
    "&:hover fieldset": {
      borderColor: "#1de9b6",
    },
    "&.Mui-disabled fieldset": {
      borderColor: "#1de9b6",
    },
  },
};

const CreateInvoice = () => {
  const [user, setUser] = useState(null);
  const [seller, setSeller] = useState([]);

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("synolab_user"));
    if (loggedUser) {
      setUser(loggedUser);
    }
  }, []);

  useEffect(() => {
    axios
      .get("https://generateapi.techsnack.online/api/seller", {
        headers: { Authorization: " uNssOYvK2Q3Ko2KG" },
      })
      .then((res) => {
        setSeller(res.data.Data);
        console.log(res.data.Data);
      })
      .catch((err) => console.error(err));
  }, []);

  if (!user) {
    return (
      <Box sx={{ py: 10, textAlign: "center" }}>
        <Typography variant="h6" color="error">
          You must be logged in to access this page.
        </Typography>
        <Typography>
          Please login first from the <strong>header</strong>.
        </Typography>
      </Box>
    );
  }

  return (
    <>
      <Layout>
        <Box
          sx={{
            minHeight: "85vh",
            background: "#2c5364",
            py: 5,
            color: "#fff",
          }}
        >
          <Container maxWidth="md">
            <Typography
              variant="h4"
              sx={{ mb: 3, textAlign: "center", color: "#00e5ff" }}
            >
              Create Invoice
            </Typography>

            <Paper sx={{ p: 3, backgroundColor: "#030709" }}>
              {/* Seller Details */}
              <Typography
                variant="h6"
                sx={{
                  mb: 2,
                  fontWeight: 700,
                  color: "#fff",
                  textAlign: "left",
                }}
              >
                Seller Details
              </Typography>

              {seller.map((item) => (
                <Box
                  key={item._id}
                  sx={{ display: "flex", flexDirection: "column", gap: 2 }}
                >
                  <TextField
                    fullWidth
                    disabled
                    label="Name"
                    value={item.name}
                    sx={textFieldStyle}
                  />

                  <Grid container spacing={2}>
                    <Grid size={{ xs: 12, sm: 12, md: 5, lg: 6 }}>
                      <TextField
                        fullWidth
                        disabled
                        label="Email"
                        value={item.email}
                        sx={textFieldStyle}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 12, md: 5, lg: 6 }}>
                      <TextField
                        fullWidth
                        disabled
                        label="Phone"
                        value={item.phone}
                        sx={textFieldStyle}
                      />
                    </Grid>
                  </Grid>

                  <TextField
                    fullWidth
                    disabled
                    label="Address"
                    value={item.address}
                    sx={textFieldStyle}
                  />
                </Box>
              ))}

              {/* Customer Details */}

              <Typography
                variant="h6"
                sx={{
                  mb: 2,
                  fontWeight: 700,
                  color: "#fff",
                  textAlign: "left",
                  mt: 3,
                }}
              >
                Customer Details
              </Typography>
            </Paper>
          </Container>
        </Box>
      </Layout>
    </>
  );
};

export default CreateInvoice;
