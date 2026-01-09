// src/pages/Invoices.jsx

import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  Box,
} from "@mui/material";
import axios from "axios";
import { useHistory } from "react-router-dom";

const glassBg = "rgba(255,255,255,0.04)";
const glassBorder = "rgba(0,229,255,0.25)";
const glowCyan = "0 0 22px rgba(0,229,255,0.45)";

const Invoices = () => {
  const [invoices, setInvoices] = useState([]);
  const history = useHistory();

  // ---invoice-fetch [GET]---

  useEffect(() => {
    axios
      .get("https://generateapi.techsnack.online/api/invoiced", {
        headers: { Authorization: "0xboU7GLQsRBYLkq" },
      })
      .then((res) => {
        setInvoices(res.data.Data || []);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <Box
      sx={{
        py: "60px",
        minHeight: "87vh",
        background:
          "radial-gradient(circle at top, rgba(0,229,255,0.08), transparent 40%), #0b1220",
      }}
    >
      <Container maxWidth="lg">
        <Typography variant="h5" sx={{ mb: 3, color: "#fff", fontWeight: 600 }}>
          Invoice History
        </Typography>

        <Paper
          sx={{
            background: glassBg,
            backdropFilter: "blur(16px)",
            borderRadius: "18px",
            border: `1px solid ${glassBorder}`,
            boxShadow: glowCyan,
            overflowX: "auto",
          }}
        >
          {/* ---Invoice-list-table--- */}

          <Table sx={{ background: "transparent" }}>
            <TableHead>
              <TableRow
                sx={{
                  background: "rgba(0,229,255,0.08)",
                }}
              >
                <TableCell sx={{ color: "#00e5ff" }}>Invoice No</TableCell>
                <TableCell sx={{ color: "#00e5ff" }}>Customer Name</TableCell>
                <TableCell sx={{ color: "#00e5ff" }}>Date</TableCell>
                <TableCell sx={{ color: "#00e5ff" }}>Items</TableCell>
                <TableCell sx={{ color: "#00e5ff" }}>Total (₹)</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {invoices.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    sx={{ color: "#fff", textAlign: "center", py: 4 }}
                  >
                    No invoices found
                  </TableCell>
                </TableRow>
              )}

              {invoices.map((inv, index) => (
                <TableRow
                  key={inv._id}
                  hover
                  sx={{
                    cursor: "pointer",
                    "&:hover": {
                      background: "rgba(0,229,255,0.08)",
                    },
                  }}
                  onClick={() => history.push(`/invoices/${inv._id}`)}
                >
                  <TableCell sx={{ color: "#fff" }}>
                    {inv.invoiceNumber}
                  </TableCell>
                  <TableCell
                    sx={{ color: "#fff", textTransform: "capitalize" }}
                  >
                    {inv.customer?.name || inv.customer?._id || "N/A"}
                  </TableCell>
                  <TableCell sx={{ color: "#fff" }}>{inv.date}</TableCell>
                  <TableCell sx={{ color: "#fff" }}>
                    {Array.isArray(inv.items)
                      ? inv.items.length
                      : JSON.parse(inv.items || "[]").length}
                  </TableCell>
                  <TableCell sx={{ color: "#1de9b6", fontWeight: 600 }}>
                    ₹{inv.grandTotal}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>
      </Container>
    </Box>
  );
};

export default Invoices;
