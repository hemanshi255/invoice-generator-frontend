// ==== About.jsx ====

import React from "react";
import { Box, Container, Typography, Grid } from "@mui/material";
import { FaFileInvoiceDollar } from "react-icons/fa6";
import { RiBillFill } from "react-icons/ri";
import { RiSecurePaymentLine } from "react-icons/ri";
import { MdCenterFocusWeak } from "react-icons/md";
import Layout from "../components/Layout";

const About = () => {
  return (
    <>
      <Layout>
        <Box
          sx={{
            py: { xs: 8, md: 12 },
            background: "linear-gradient(180deg, #f2f8fb, #e8f1f5)",
          }}
        >
          <Container maxWidth="lg">
            <Grid container spacing={6} alignItems="center">
              {/* text Content */}
              <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12 }}>
                <Typography
                  sx={{
                    fontSize: "16px",
                    letterSpacing: "0.18em",
                    fontWeight: 600,
                    color: "#2c5364",
                    mb: 1,
                  }}
                >
                  ABOUT SYNOLAB
                </Typography>

                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 800,
                    mb: 2,
                    fontFamily: "Poppins, sans-serif",
                    color: "#0f2027",
                  }}
                >
                  Built for modern laboratories and medical suppliers
                </Typography>

                <Typography
                  sx={{
                    fontSize: "16px",
                    lineHeight: 1.8,
                    color: "#4a4a4a",
                  }}
                >
                  SynoLab is a digital invoice generation platform designed to
                  simplify billing for laboratories, hospitals, and medical
                  product suppliers. It helps you create accurate, professional
                  invoices in seconds — without complex systems or manual
                  calculations.
                  <br />
                  <br />
                  Whether you deal with reagents, chemicals, or lab equipment,
                  SynoLab keeps your invoicing organized, fast, and reliable.
                </Typography>
              </Grid>

              {/* cards Content  */}
              <Grid size={{ xS: 12, sm: 12, md: 12, lg: 12 }}>
                <Box
                  sx={{
                    background: "#ffffff",
                    borderRadius: "18px",
                    p: 4,
                    boxShadow: "0 20px 60px rgba(0,0,0,0.08)",
                  }}
                >
                  <Grid container spacing={2}>
                    {[
                      {
                        icon: <FaFileInvoiceDollar />,
                        title: "Fast Invoicing",
                        desc: "Create invoices instantly with automatic calculations.",
                      },
                      {
                        icon: <MdCenterFocusWeak />,
                        title: "Lab-Focused",
                        desc: "Designed specifically for laboratory and medical use.",
                      },
                      {
                        icon: <RiBillFill />,
                        title: "Professional Bills",
                        desc: "Generate clean, professional invoices every time.",
                      },
                      {
                        icon: <RiSecurePaymentLine />,
                        title: "Simple & Secure",
                        desc: "No complicated setup. Just open and start billing.",
                      },
                    ].map((item, index) => (
                      <Grid size={{ xs: 12, sm: 12, md: 6, lg: 3 }} key={index}>
                        <Typography variant="h4" sx={{ color: "#2c5364" }}>
                          {item.icon}
                        </Typography>
                        <Typography
                          sx={{
                            fontWeight: 700,
                            fontSize: "16px",
                            mb: 0.5,
                            color: "#0f2027",
                          }}
                        >
                          {item.title}
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: "14px",
                            color: "#6b6b6b",
                            lineHeight: 1.6,
                          }}
                        >
                          {item.desc}
                        </Typography>
                      </Grid>
                    ))}
                  </Grid>
                </Box>
              </Grid>
            </Grid>
          </Container>
        </Box>
      </Layout>
    </>
  );
};

export default About;
