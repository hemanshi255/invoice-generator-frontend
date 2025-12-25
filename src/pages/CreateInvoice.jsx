// ==== CreateInvoice.jsx ====

import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  TextField,
  Button,
  Paper,
  colors,
} from "@mui/material";
import Layout from "../components/Layout";
import { Field, Form, Formik } from "formik";

const CreateInvoice = () => {
  return (
    <>
      <Layout>
        <Box
          sx={{
            py: { xs: 6, md: 10 },
            backgroundColor: "#1c5269ff",
            minHeight: "100vh",
          }}
        >
          <Container maxWidth="lg">
            {/* Page Title */}
            {/* <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                mb: 4,
                color: "#00e5ff",
                fontFamily: "Poppins, sans-serif",
              }}
            >
              Create Invoice
            </Typography> */}

            <Grid container spacing={3}>
              <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12 }}>
                <Paper
                  sx={{ p: 3, borderRadius: 3, backgroundColor: "#01161fff" }}
                >
                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 700,
                      mb: 2,
                      color: "#fff",
                      textAlign: "left",
                      fontFamily: "monospace",
                      textShadow: "5px 8px 8px rgba(168,168,168,0.7)",
                    }}
                  >
                    Seller Details
                  </Typography>

                  <Formik>
                    <Form
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "15px",
                      }}
                    >
                      <Field
                        placeholder="Lab Name"
                        style={{
                          borderRadius: "10px",
                          fontSize: "17px",
                          color: "#fff",
                          borderColor: "#1de9b6",
                          padding: "10px 0px 10px 10px",
                          backgroundColor: "transparent",
                        }}
                      ></Field>

                      <Grid container spacing={1.5}>
                        <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
                          <Field
                            placeholder="Email"
                            style={{
                              width: "97%",
                              color: "#fff",
                              fontSize: "17px",
                              borderRadius: "10px",
                              borderColor: "#1de9b6",
                              padding: "10px 0px 10px 10px",
                              backgroundColor: "transparent",
                            }}
                          ></Field>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
                          <Field
                            placeholder="Contact"
                            style={{
                              width: "97%",
                              color: "#fff",
                              fontSize: "17px",
                              borderRadius: "10px",
                              borderColor: "#1de9b6",
                              padding: "10px 0px 10px 10px",
                              backgroundColor: "transparent",
                            }}
                          ></Field>
                        </Grid>
                      </Grid>

                      <Field
                        placeholder="Address"
                        style={{
                          borderRadius: "10px",
                          color: "#fff",
                          fontSize: "17px",
                          borderColor: "#1de9b6",
                          padding: "10px 0px 10px 10px",
                          backgroundColor: "transparent",
                        }}
                      ></Field>
                    </Form>
                  </Formik>
                </Paper>
              </Grid>

              <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12 }}>
                <Paper
                  sx={{ p: 3, borderRadius: 3, backgroundColor: "#01161fff" }}
                >
                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 700,
                      mb: 2,
                      color: "#fff",
                      textAlign: "left",
                      fontFamily: "monospace",
                      textShadow: "5px 8px 8px rgba(168,168,168,0.7)",
                    }}
                  >
                    Customer Details
                  </Typography>

                  <Formik>
                    <Form
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "15px",
                      }}
                    >
                      <Field
                        placeholder="Hospital/Lab/Customer Name"
                        style={{
                          borderRadius: "10px",
                          color: "#fff",
                          fontSize: "17px",
                          borderColor: "#1de9b6",
                          padding: "10px 0px 10px 10px",
                          backgroundColor: "transparent",
                        }}
                      ></Field>

                      <Grid container spacing={1.5}>
                        <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
                          <Field
                            placeholder="Email"
                            style={{
                              width: "97%",
                              color: "#fff",
                              fontSize: "17px",
                              borderRadius: "10px",
                              borderColor: "#1de9b6",
                              padding: "10px 0px 10px 10px",
                              backgroundColor: "transparent",
                            }}
                          ></Field>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
                          <Field
                            placeholder="Contact"
                            style={{
                              width: "97%",
                              color: "#fff",
                              fontSize: "17px",
                              borderRadius: "10px",
                              borderColor: "#1de9b6",
                              padding: "10px 0px 10px 10px",
                              backgroundColor: "transparent",
                            }}
                          ></Field>
                        </Grid>
                      </Grid>

                      <Field
                        placeholder="Address"
                        style={{
                          borderRadius: "10px",
                          color: "#fff",
                          fontSize: "17px",
                          borderColor: "#1de9b6",
                          padding: "10px 0px 10px 10px",
                          backgroundColor: "transparent",
                        }}
                      ></Field>
                    </Form>
                  </Formik>
                </Paper>
              </Grid>
            </Grid>
          </Container>
        </Box>
      </Layout>
    </>
  );
};

export default CreateInvoice;
