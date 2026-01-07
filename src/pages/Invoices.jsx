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
} from "@mui/material";
import Box from "@mui/material/Box";
import axios from "axios";
import { TableContainer } from "@mui/material";

const glassBg = "rgba(255,255,255,0.04)";
const glassBorder = "rgba(0,229,255,0.25)";
const glowCyan = "0 0 22px rgba(0,229,255,0.45)";

const Invoices = () => {
  const [invoices, setInvoices] = useState([]);

  const fetchInvoices = () => {
    axios
      .get("https://generateapi.techsnack.online/api/invoices", {
        headers: {
          Authorization: "0xboU7GLQsRBYLkq",
        },
      })
      .then((res) => {
        setInvoices(res.data.Data);
      })
      .catch((err) => {
        console.log("Invoice fetch error", err);
      });
  };

  useEffect(() => {
    fetchInvoices();
  }, []);

  return (
    <Box
      sx={{
        py: "60px",
        background:
          "radial-gradient(circle at top, rgba(0,229,255,0.08), transparent 40%), #0b1220",
        minHeight: "100vh",
      }}
    >
      <Container maxWidth="lg">
        <Typography variant="h5" gutterBottom sx={{ color: "#fff", mb: 2 }}>
          Invoices
        </Typography>

        {/* ===== Invoice Table ===== */}

        <TableContainer
          component={Paper}
          sx={{
            background: glassBg,
            backdropFilter: "blur(16px)",
            borderRadius: "18px",
            border: `1px solid ${glassBorder}`,
            boxShadow: glowCyan,
          }}
        >
          <Table sx={{ background: "transparent" }}>
            <TableHead>
              <TableRow>
                <TableCell sx={{ color: "#00e5ff" }}>Invoice No</TableCell>
                <TableCell sx={{ color: "#00e5ff" }}>Customer</TableCell>
                <TableCell sx={{ color: "#00e5ff" }}>Date</TableCell>
                <TableCell sx={{ color: "#00e5ff" }}>Product</TableCell>
                <TableCell sx={{ color: "#00e5ff" }}>Qty</TableCell>
                <TableCell sx={{ color: "#00e5ff" }}>Price</TableCell>
                <TableCell sx={{ color: "#00e5ff" }}>SubTotal</TableCell>
                <TableCell sx={{ color: "#00e5ff" }}>Tax</TableCell>
                <TableCell sx={{ color: "#00e5ff" }}>Total</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {invoices.map((inv) => (
                <TableRow key={inv._id} hover>
                  <TableCell sx={{ color: "#fff" }}>
                    {inv.invoiceNumber}
                  </TableCell>

                  <TableCell
                    sx={{ color: "#fff", textTransform: "capitalize" }}
                  >
                    {inv.customer?.name}
                  </TableCell>

                  <TableCell sx={{ color: "#fff" }}>{inv.date}</TableCell>

                  <TableCell
                    sx={{ color: "#fff", textTransform: "capitalize" }}
                  >
                    {inv.product?.name}
                  </TableCell>

                  <TableCell sx={{ color: "#fff" }}>{inv.quantity}</TableCell>

                  <TableCell sx={{ color: "#fff" }}>₹{inv.price}</TableCell>

                  <TableCell sx={{ color: "#fff" }}>₹{inv.subTotal}</TableCell>

                  <TableCell sx={{ color: "#fff" }}>{inv.tax}%</TableCell>

                  <TableCell
                    sx={{
                      color: "#1de9b6",
                      fontWeight: 600,
                    }}
                  >
                    ₹{inv.total}
                  </TableCell>
                </TableRow>
              ))}

              {invoices.length === 0 && (
                <TableRow>
                  <TableCell colSpan={9} align="center" sx={{ color: "#aaa" }}>
                    No invoices found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Container>
    </Box>
  );
};

export default Invoices;
