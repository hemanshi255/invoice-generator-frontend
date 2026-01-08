// src/pages/InvoiceDetail.jsx

import { useEffect, useState } from "react";
import { useParams, useHistory } from "react-router-dom";
import {
  Container,
  Typography,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Divider,
  Box,
  Stack,
  Button,
} from "@mui/material";
import axios from "axios";

const API = "https://generateapi.techsnack.online/api";

/* ---------- THEME ---------- */
const glassBg = "rgba(255,255,255,0.04)";
const glassBorder = "rgba(0,229,255,0.25)";
const glowCyan = "0 0 22px rgba(0,229,255,0.45)";
const glowTeal = "0 0 22px rgba(29,233,182,0.45)";

const InvoiceDetail = () => {
  const { index } = useParams();
  const history = useHistory();

  const [invoice, setInvoice] = useState(null);
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);

  /* ---------- FETCH DATA ---------- */
  useEffect(() => {
    // Fetch products
    axios
      .get(`${API}/products`, {
        headers: { Authorization: "0xboU7GLQsRBYLkq" },
      })
      .then((res) => setProducts(res.data.Data))
      .catch((err) => console.error(err));

    // Fetch customers
    axios
      .get(`${API}/customers`, {
        headers: { Authorization: "0xboU7GLQsRBYLkq" },
      })
      .then((res) => setCustomers(res.data.Data))
      .catch((err) => console.error(err));

    // Fetch invoices
    axios
      .get(`${API}/invoiced`, {
        headers: { Authorization: "0xboU7GLQsRBYLkq" },
      })
      .then((res) => {
        const allInvoices = res.data.Data || [];
        if (allInvoices[index]) {
          const parsedItems = Array.isArray(allInvoices[index].items)
            ? allInvoices[index].items
            : JSON.parse(allInvoices[index].items || "[]");
          setInvoice({ ...allInvoices[index], items: parsedItems });
        }
      })
      .catch((err) => console.error(err));
  }, [index]);

  if (!invoice) {
    return (
      <Box
        sx={{
          py: "60px",
          minHeight: "87vh",
          background:
            "radial-gradient(circle at top, rgba(0,229,255,0.08), transparent 40%), #0b1220",
          color: "#fff",
          textAlign: "center",
        }}
      >
        <Typography variant="h6" sx={{ color: "#fff" }}>
          Loading invoice...
        </Typography>
      </Box>
    );
  }

  const customer = customers.find((c) => c._id === invoice.customer) || {};
  const getProductDetails = (productName) =>
    products.find((p) => p.name === productName);
  const grandTotal = invoice.items.reduce((sum, item) => sum + item.total, 0);

  return (
    <Box
      sx={{
        py: "60px",
        minHeight: "87vh",
        background:
          "radial-gradient(circle at top, rgba(0,229,255,0.08), transparent 40%), #0b1220",
      }}
    >
      <Container maxWidth="md">
        <Button
          onClick={() => history.goBack()}
          sx={{
            mb: 3,
            color: "#00e5ff",
            border: `1px solid #00e5ff`,
            borderRadius: "8px",
            "&:hover": { background: "rgba(0,229,255,0.08)" },
          }}
        >
          Back
        </Button>

        <Typography variant="h5" gutterBottom sx={{ color: "#fff", mb: 2 }}>
          Invoice Details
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
            color: "#fff",
          }}
        >
          <Stack spacing={3}>
            {/* Invoice Header */}
            <Box>
              <Typography variant="subtitle1">
                <strong>Invoice No:</strong> {invoice.invoiceNumber}
              </Typography>
              <Typography variant="subtitle1">
                <strong>Date:</strong> {invoice.date}
              </Typography>
            </Box>

            {/* Customer Details */}
            <Box>
              <Typography
                variant="h6"
                sx={{
                  fontFamily: "monospace",
                  fontStyle: "italic",
                  color: "#1de9b6",
                }}
              >
                Customer Details
              </Typography>
              <Divider sx={{ my: 1, backgroundColor: "#fff" }} />
              <Typography sx={{ mb: 0.5 }}>
                <strong>Name:</strong> {customer.name || "-"}
              </Typography>
              <Typography sx={{ mb: 0.5 }}>
                <strong>Organization:</strong> {customer.organization || "-"}
              </Typography>
              <Typography sx={{ mb: 0.5 }}>
                <strong>Phone:</strong> {customer.phone || "-"}
              </Typography>
              <Typography sx={{ mb: 0.5 }}>
                <strong>GST:</strong> {customer.gst || "-"}
              </Typography>
            </Box>

            {/* Item Table */}
            <Box>
              <Typography
                variant="h6"
                gutterBottom
                sx={{
                  fontFamily: "monospace",
                  fontStyle: "italic",
                  color: "#1de9b6",
                }}
              >
                Invoice Items
              </Typography>
              <Divider sx={{ my: 1, backgroundColor: "#fff" }} />

              <Box sx={{ overflowX: "auto" }}>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ color: "#00e5ff" }}>Product</TableCell>
                      <TableCell sx={{ color: "#00e5ff" }}>CAS No</TableCell>
                      <TableCell sx={{ color: "#00e5ff" }}>Batch</TableCell>
                      <TableCell sx={{ color: "#00e5ff" }}>Qty</TableCell>
                      <TableCell sx={{ color: "#00e5ff" }}>Price (₹)</TableCell>
                      <TableCell sx={{ color: "#00e5ff" }}>Total (₹)</TableCell>
                      <TableCell sx={{ color: "#00e5ff" }}>Hazard</TableCell>
                    </TableRow>
                  </TableHead>

                  <TableBody>
                    {invoice.items.map((item, i) => {
                      const product = getProductDetails(item.product);
                      return (
                        <TableRow key={i}>
                          <TableCell
                            sx={{ color: "#fff", textTransform: "capitalize" }}
                          >
                            {item.product}
                          </TableCell>
                          <TableCell sx={{ color: "#fff" }}>
                            {product?.casNumber || "-"}
                          </TableCell>
                          <TableCell sx={{ color: "#fff" }}>
                            {item.batch}
                          </TableCell>
                          <TableCell sx={{ color: "#fff" }}>
                            {item.quantity}
                          </TableCell>
                          <TableCell sx={{ color: "#fff" }}>
                            {item.price}
                          </TableCell>
                          <TableCell sx={{ color: "#fff" }}>
                            {item.total}
                          </TableCell>
                          <TableCell sx={{ color: "#fff" }}>
                            {product?.hazardLevel || "-"}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </Box>
            </Box>

            {/* Grand Total */}
            <Box sx={{ textAlign: "right", mt: 2 }}>
              <Typography variant="h6" sx={{ color: "#1de9b6" }}>
                Grand Total: ₹{grandTotal}
              </Typography>
            </Box>

            {/* Safety Notes */}
            <Box>
              <Typography
                variant="h6"
                sx={{
                  color: "#1de9b6",
                  fontStyle: "italic",
                  fontFamily: "monospace",
                }}
              >
                Safety Notes
              </Typography>
              <Divider sx={{ my: 1, backgroundColor: "#fff" }} />
              {invoice.items.map((item, i) => {
                const product = getProductDetails(item.product);
                return (
                  <Typography key={i} sx={{ mt: 1.5 }}>
                    •{" "}
                    <strong style={{ textTransform: "capitalize" }}>
                      {item.product}:
                    </strong>{" "}
                    {product?.safetyNotes || "No special instructions"}
                  </Typography>
                );
              })}
            </Box>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
};

export default InvoiceDetail;
