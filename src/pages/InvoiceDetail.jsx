// --src/pages/InvoiceDetail--

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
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
} from "@mui/material";
import axios from "axios";

const glassBg = "rgba(255,255,255,0.04)";
const glassBorder = "rgba(0,229,255,0.25)";
const glowCyan = "0 0 22px rgba(0,229,255,0.45)";
const glowGreen = "0 0 22px rgba(29,233,182,0.45)";

const InvoiceDetail = () => {
  const { id } = useParams();
  const [invoice, setInvoice] = useState(null);
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    axios
      .get("https://generateapi.techsnack.online/api/invoiced", {
        headers: {
          Authorization: "0xboU7GLQsRBYLkq",
        },
      })
      .then((res) => setInvoice(res.data.Data?.[id]))
      .catch(() => {});

    axios
      .get("https://generateapi.techsnack.online/api/products", {
        headers: {
          Authorization: "0xboU7GLQsRBYLkq",
        },
      })
      .then((res) => setProducts(res.data.Data || []))
      .catch(() => {});

    axios
      .get("https://generateapi.techsnack.online/api/customers", {
        headers: {
          Authorization: "0xboU7GLQsRBYLkq",
        },
      })
      .then((res) => setCustomers(res.data.Data || []))
      .catch(() => {});
  }, [id]);

  if (!invoice) {
    return (
      <Container sx={{ py: 6 }}>
        <Typography sx={{ color: "#fff" }}>Invoice not found</Typography>
      </Container>
    );
  }

  const customer = customers.find(
    (c) => c._id === invoice.customer || c.name === invoice.customer
  );

  const getProduct = (name) => products.find((p) => p.name === name);

  const grandTotal = invoice.items.reduce(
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
            boxShadow: glowCyan,
            color: "#fff",
          }}
        >
          {/* ---Inv-No. & Date--- */}

          <Box sx={{ mb: 3 }}>
            <Typography>
              <strong>Invoice No:</strong> {invoice.invoiceNumber}
            </Typography>
            <Typography>
              <strong>Date:</strong> {invoice.date}
            </Typography>
          </Box>

          {/* ---customer-detail--- */}

          <Typography
            variant="h6"
            sx={{ color: "#1de9b6", fontStyle: "italic" }}
          >
            Customer Details
          </Typography>
          <Divider sx={{ my: 1, backgroundColor: "#fff" }} />

          <Typography>
            <strong>Name:</strong> {customer?.name}
          </Typography>
          <Typography>
            <strong>Organization:</strong> {customer?.organization}
          </Typography>
          <Typography>
            <strong>Phone:</strong> {customer?.phone}
          </Typography>
          <Typography>
            <strong>GST:</strong> {customer?.gst}
          </Typography>

          {/* --product-detail--- */}

          <Box sx={{ mt: 4 }}>
            <Typography
              variant="h6"
              sx={{ color: "#1de9b6", fontStyle: "italic" }}
            >
              Invoice Items
            </Typography>
            <Divider sx={{ my: 1, backgroundColor: "#fff" }} />

            <Table>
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
                {invoice.items.map((item, i) => (
                  <TableRow key={i}>
                    <TableCell sx={{ color: "#fff" }}>{item.product}</TableCell>
                    <TableCell sx={{ color: "#fff" }}>{item.batch}</TableCell>
                    <TableCell sx={{ color: "#fff" }}>
                      {item.quantity}
                    </TableCell>
                    <TableCell sx={{ color: "#fff" }}>₹{item.price}</TableCell>
                    <TableCell sx={{ color: "#fff" }}>₹{item.total}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Box>

          {/* ---grand-total--- */}

          <Box sx={{ mt: 3, textAlign: "right" }}>
            <Typography variant="h6">
              <strong style={{ color: "#1de9b6" }}>Grand Total:</strong> ₹
              {grandTotal}
            </Typography>
          </Box>

          {/* ---Safety Notes--- */}

          <Box sx={{ mt: 4 }}>
            <Typography
              variant="h6"
              sx={{ color: "#1de9b6", fontStyle: "italic" }}
            >
              Safety Notes
            </Typography>
            <Divider sx={{ my: 1, backgroundColor: "#fff" }} />

            {invoice.items.map((item, i) => {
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
