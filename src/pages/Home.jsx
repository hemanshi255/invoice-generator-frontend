// ==== Home.jsx ====

import React from "react";
import { Box, Container, Typography, Button, Link } from "@mui/material";
import Layout from "../components/Layout";

const Home = () => {
  return (
    <>
      <Layout>
        <Box
          sx={{
            minHeight: "85vh",
            display: "flex",
            alignItems: "center",
            backgroundImage: `
linear-gradient(
    rgba(15, 32, 39, 0.45),
    rgba(44, 83, 100, 0.45)
  ),
  url("/img/hero-bg.png")
`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            color: "#ffffff",
          }}
        >
          <Container maxWidth="md">
            <Box
              sx={{
                textAlign: "center",
              }}
            >
              {/* Title */}
              <Typography
                variant="h3"
                sx={{
                  fontWeight: 800,
                  letterSpacing: "0.12em",
                  fontFamily: "Poppins, sans-serif",
                  mb: 3,
                }}
              >
                SYNOLAB
              </Typography>

              {/* Subtitle */}
              <Typography
                sx={{
                  fontSize: "18px",
                  maxWidth: 620,
                  margin: "0 auto",
                  opacity: 0.9,
                  mb: 3,
                }}
              >
                Digital invoice generation built for laboratories, hospitals,
                and medical suppliers.
              </Typography>

              <Link underline="none" href="/create">
                <Button
                  variant="contained"
                  sx={{
                    background: "linear-gradient(90deg, #00e5ff, #1de9b6)",
                    color: "#000",
                    px: 3,
                    fontWeight: 600,
                    borderRadius: "30px",
                    textTransform: "uppercase",
                    "&:hover": {
                      background: "linear-gradient(90deg, #1de9b6, #00e5ff)",
                    },
                    animation: "pulse 2.0s ease-in-out infinite",
                    "@keyframes pulse": {
                      "0%": {
                        transform: "scale(1)",
                      },
                      "50%": {
                        transform: "scale(1.07)",
                      },
                      "100%": {
                        transform: "scale(1)",
                      },
                    },
                  }}
                >
                  Create Invoice
                </Button>
              </Link>
            </Box>
          </Container>
        </Box>
      </Layout>
    </>
  );
};

export default Home;
