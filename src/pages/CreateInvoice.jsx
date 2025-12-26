// === CreateInvoice.jsx ===

import React, { useState, useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Paper,
} from "@mui/material";

const CreateInvoice = () => {
  const [user, setUser] = useState(null);

  // If not logged in, show message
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
    <Box
      sx={{
        minHeight: "85vh",
        background: "linear-gradient(90deg, #0f2027, #203a43, #2c5364)",
        py: 5,
        color: "#fff",
      }}
    >
      <Container maxWidth="md">
        <Typography variant="h4" sx={{ mb: 3, textAlign: "center" }}>
          Create Invoice
        </Typography>
      </Container>
    </Box>
  );
};

export default CreateInvoice;
