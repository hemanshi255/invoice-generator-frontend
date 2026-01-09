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
  Button,
} from "@mui/material";
import axios from "axios";
import { FaArrowLeft } from "react-icons/fa6";
import { TableContainer } from "@mui/material";

const API = "https://generateapi.techsnack.online/api";

const glassBg = "rgba(255,255,255,0.04)";
const glassBorder = "rgba(0,229,255,0.25)";
const glowCyan = "0 0 22px rgba(0,229,255,0.45)";
const glowTeal = "0 0 22px rgba(29,233,182,0.45)";

const InvoiceDetail = () => {
  const { id } = useParams();
  const history = useHistory();

  const [invoice, setInvoice] = useState(null);
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // fetch invoices
    axios
      .get(`${API}/invoiced`, {
        headers: { Authorization: "0xboU7GLQsRBYLkq" },
      })
      .then((res) => {
        const data = res.data.Data || [];
        const foundInvoice = data.find((inv) => inv._id === id);
        setInvoice(foundInvoice);
      });

    // fetch customers
    axios
      .get(`${API}/customers`, {
        headers: { Authorization: "0xboU7GLQsRBYLkq" },
      })
      .then((res) => setCustomers(res.data.Data || []));

    // fetch products
    axios
      .get(`${API}/products`, {
        headers: { Authorization: "0xboU7GLQsRBYLkq" },
      })
      .then((res) => setProducts(res.data.Data || []));
  }, [id]);

  if (!invoice) {
    return (
      <Container sx={{ py: 6 }}>
        <Typography sx={{ color: "#fff" }}>Invoice not found</Typography>
      </Container>
    );
  }

  const items =
    typeof invoice.items === "string"
      ? JSON.parse(invoice.items)
      : invoice.items;

  // find customer

  const customer =
    typeof invoice.customer === "object"
      ? invoice.customer
      : customers.find(
          (c) => c._id?.toString() === invoice.customer?.toString()
        );

  // find product
  const getProduct = (name) => products.find((p) => p.name === name);

  // total
  const grandTotal = items.reduce(
    (sum, item) => sum + Number(item.total || 0),
    0
  );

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
          variant="contained"
          onClick={() => history.push("/dashboard")}
          sx={{
            fontWeight: 600,
            color: "#000",
            mb: 2,
            background: "linear-gradient(90deg, #00e5ff, #1de9b6)",
            "&:hover": {
              background: "linear-gradient(90deg, #1de9b6, #00e5ff)",
            },
          }}
        >
          <FaArrowLeft style={{ marginRight: "10px" }} />
          Back to Dashboard
        </Button>

        <Typography variant="h5" sx={{ color: "#fff", mb: 3 }}>
          Invoice Details
        </Typography>

        <Paper
          sx={{
            p: 4,
            background: glassBg,
            backdropFilter: "blur(16px)",
            borderRadius: "18px",
            border: `1px solid ${glassBorder}`,
            boxShadow: glowTeal,
            color: "#fff",
          }}
        >
          {/* Invoice header */}
          <Box sx={{ mb: 3 }}>
            <Typography>
              <strong>Invoice No:</strong> {invoice.invoiceNumber}
            </Typography>
            <Typography>
              <strong>Date:</strong> {invoice.date}
            </Typography>
          </Box>

          {/* Customer */}
          <Typography variant="h6" sx={{ color: "#1de9b6" }}>
            Customer Details
          </Typography>
          <Divider sx={{ my: 1 }} />

          <Typography>
            <strong>Name:</strong> {customer?.name || "N/A"}
          </Typography>
          <Typography>
            <strong>Organization:</strong> {customer?.organization || "-"}
          </Typography>
          <Typography>
            <strong>Phone:</strong> {customer?.phone || "-"}
          </Typography>
          <Typography>
            <strong>GST:</strong> {customer?.gst || "-"}
          </Typography>

          {/* Items */}
          <Box sx={{ mt: 4 }}>
            <Typography variant="h6" sx={{ color: "#1de9b6" }}>
              Invoice Items
            </Typography>
            <Divider sx={{ my: 1 }} />
            <TableContainer
              component={Paper}
              sx={{
                overflowX: "auto",
                background: glassBg,
                backdropFilter: "blur(16px)",
                borderRadius: "18px",
                border: `1px solid ${glassBorder}`,
                boxShadow: glowCyan,
              }}
            >
              <Table sx={{ background: "transparent", color: "#fff" }}>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ color: "#00e5ff" }}>Product</TableCell>
                    <TableCell sx={{ color: "#00e5ff" }}>Batch</TableCell>
                    <TableCell sx={{ color: "#00e5ff" }}>Qty</TableCell>
                    <TableCell sx={{ color: "#00e5ff" }}>Price</TableCell>
                    <TableCell sx={{ color: "#00e5ff" }}>Total</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {items.map((item, i) => (
                    <TableRow key={i}>
                      <TableCell sx={{ color: "#fff" }}>
                        {item.product}
                      </TableCell>
                      <TableCell sx={{ color: "#fff" }}>{item.batch}</TableCell>
                      <TableCell sx={{ color: "#fff" }}>
                        {item.quantity}
                      </TableCell>
                      <TableCell sx={{ color: "#fff" }}>
                        ₹{item.price}
                      </TableCell>
                      <TableCell sx={{ color: "#fff" }}>
                        ₹{item.total}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>

          {/* Grand total */}
          <Box sx={{ mt: 3, textAlign: "right" }}>
            <Typography variant="h6">
              <strong style={{ color: "#1de9b6" }}>Grand Total:</strong> ₹
              {grandTotal}
            </Typography>
          </Box>

          {/* Safety notes */}
          <Box sx={{ mt: 4 }}>
            <Typography variant="h6" sx={{ color: "#1de9b6" }}>
              Safety Notes
            </Typography>
            <Divider sx={{ my: 1 }} />

            {items.map((item, i) => {
              const product = getProduct(item.product);
              return (
                <Typography key={i} sx={{ mt: 1 }}>
                  • <strong>{item.product}:</strong>{" "}
                  {product?.safetyNotes || "No special instructions"}
                </Typography>
              );
            })}
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default InvoiceDetail;
