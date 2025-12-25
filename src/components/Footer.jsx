// ==== Footer.jsx ====

import React from "react";
import { Box, Container, Typography } from "@mui/material";
import { GiFizzingFlask } from "react-icons/gi";

const Footer = () => {
  return (
    <Box
      sx={{
        background: "linear-gradient(90deg, #0f2027, #203a43, #2c5364)",
        color: "#ffffff",
      }}
    >
      <Container maxWidth="xl">
        {/*  Logo  */}
        <Box
          sx={{
            py: 4,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 1.5,
          }}
        >
          <GiFizzingFlask size={36} color="#00e5ff" />

          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              letterSpacing: "0.14em",
              fontFamily: "Poppins, sans-serif",
            }}
          >
            SYNOLAB
          </Typography>

          <Typography
            sx={{
              fontSize: "14px",
              opacity: 0.85,
              textAlign: "center",
            }}
          >
            Smart invoicing for modern laboratories
          </Typography>
        </Box>

        {/*  Copyright */}
        <Box
          sx={{
            borderTop: "1px solid rgba(255,255,255,0.15)",
            py: 2,
            textAlign: "center",
          }}
        >
          <Typography sx={{ fontSize: "13px", opacity: 0.75 }}>
            &copy; {new Date().getFullYear()} SynoLab. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
